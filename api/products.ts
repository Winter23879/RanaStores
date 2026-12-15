import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ensureSchema, getPool } from './_db';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const pool = getPool();
  if (!pool) {
    return res.status(200).json({ configured: false, products: null });
  }

  try {
    await ensureSchema(pool);

    if (req.method === 'GET') {
      const { rows } = await pool.query<{ data: unknown }>(
        'SELECT data FROM products ORDER BY sort_order ASC'
      );
      return res.status(200).json({
        configured: true,
        products: rows.map((r) => r.data),
      });
    }

    if (req.method === 'POST') {
      const body = req.body || {};

      // Initial seed when DB is empty
      if (Array.isArray(body.seed)) {
        const countRes = await pool.query<{ cnt: string }>('SELECT COUNT(*) AS cnt FROM products');
        if (Number(countRes.rows[0]?.cnt || 0) === 0) {
          for (const item of body.seed) {
            if (item && item.id) {
              await pool.query(
                'INSERT INTO products (id, data) VALUES ($1, $2::jsonb) ON CONFLICT (id) DO NOTHING',
                [String(item.id), JSON.stringify(item)]
              );
            }
          }
        }
        const { rows } = await pool.query<{ data: unknown }>(
          'SELECT data FROM products ORDER BY sort_order ASC'
        );
        return res.status(200).json({ configured: true, products: rows.map((r) => r.data) });
      }

      if (body.product && body.product.id) {
        const prod = body.product;
        await pool.query(
          `INSERT INTO products (id, sort_order, data, updated_at)
           VALUES ($1, 0, $2::jsonb, NOW())
           ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
          [String(prod.id), JSON.stringify(prod)]
        );
        return res.status(201).json({ ok: true, product: prod });
      }

      return res.status(400).json({ error: 'Missing product payload' });
    }

    if (req.method === 'PUT') {
      const body = req.body || {};
      if (!body.product || !body.product.id) {
        return res.status(400).json({ error: 'Missing product payload' });
      }
      const prod = body.product;
      await pool.query(
        `INSERT INTO products (id, data, updated_at)
         VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
        [String(prod.id), JSON.stringify(prod)]
      );
      return res.status(200).json({ ok: true, product: prod });
    }

    if (req.method === 'DELETE') {
      const reset = req.query.reset === 'true';
      if (reset) {
        await pool.query('TRUNCATE TABLE products RESTART IDENTITY');
        return res.status(200).json({ ok: true, reset: true });
      }

      const id = typeof req.query.id === 'string' ? req.query.id : '';
      if (!id) {
        return res.status(400).json({ error: 'Missing product id' });
      }
      await pool.query('DELETE FROM products WHERE id = $1', [id]);
      return res.status(200).json({ ok: true, deletedId: id });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /api/products error:', err);
    return res.status(500).json({ error: 'Database error' });
  }
}
