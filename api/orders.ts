import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ensureSchema, getPool } from './_db';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const pool = getPool();
  if (!pool) {
    return res.status(200).json({ configured: false, orders: null });
  }

  try {
    await ensureSchema(pool);

    if (req.method === 'GET') {
      const { rows } = await pool.query<{ data: unknown }>(
        'SELECT data FROM orders ORDER BY created_at DESC'
      );
      return res.status(200).json({
        configured: true,
        orders: rows.map((r) => r.data),
      });
    }

    if (req.method === 'POST') {
      const order = req.body?.order;
      if (!order || !order.id) {
        return res.status(400).json({ error: 'Missing order payload' });
      }
      await pool.query(
        `INSERT INTO orders (id, data) VALUES ($1, $2::jsonb)
         ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data`,
        [String(order.id), JSON.stringify(order)]
      );
      return res.status(201).json({ ok: true, order });
    }

    if (req.method === 'PATCH') {
      const { orderId, status } = req.body || {};
      if (!orderId || !status) {
        return res.status(400).json({ error: 'Missing orderId or status' });
      }
      await pool.query(
        `UPDATE orders SET data = jsonb_set(data, '{status}', to_jsonb($2::text)) WHERE id = $1`,
        [String(orderId), String(status)]
      );
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /api/orders error:', err);
    return res.status(500).json({ error: 'Database error' });
  }
}
