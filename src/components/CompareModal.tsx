import React from 'react';
import { Link } from 'react-router-dom';
import { formatINR } from '../data/products';
import { useStore } from '../context/StoreContext';

export const CompareBar: React.FC = () => {
  const { products, compareIds, toggleCompare, clearCompare, compareOpen, setCompareOpen, addToCart } =
    useStore();

  if (compareIds.length === 0) return null;

  const compared = products.filter((p) => compareIds.includes(p.id));

  return (
    <>
      {/* Floating Bottom Compare Tray */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-light-primary text-white rounded-full shadow-2xl px-4 py-2 flex items-center gap-3 border border-white/15">
        <span className="text-[12px] font-semibold whitespace-nowrap">
          Compare ({compared.length}/3):
        </span>
        <div className="flex items-center gap-2">
          {compared.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-1.5 bg-white/10 rounded-full pl-1.5 pr-2 py-0.5 text-[11px]"
            >
              <img src={p.image} alt="" className="w-5 h-5 rounded-full bg-white object-contain" />
              <span className="max-w-[90px] truncate">{p.brand}</span>
              <button
                type="button"
                onClick={() => toggleCompare(p.id)}
                className="text-white/70 hover:text-white"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setCompareOpen(true)}
          disabled={compared.length < 2}
          className="px-4 py-1.5 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover disabled:opacity-50 text-[#0F1111] text-[12px] font-semibold whitespace-nowrap"
        >
          Compare Specs
        </button>
        <button
          type="button"
          onClick={clearCompare}
          className="text-[11px] text-white/70 hover:text-white pr-1"
        >
          Clear
        </button>
      </div>

      {/* Spec Comparison Modal */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[85vh] overflow-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-gray-200 mb-4">
              <h2 className="font-headline text-headline-md text-[#0F1111]">
                Side-by-Side Spec Comparison
              </h2>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-3 pr-4 text-gray-500 font-medium w-36">Feature</th>
                    {compared.map((p) => (
                      <th key={p.id} className="py-3 px-4 min-w-[200px] align-top">
                        <div className="flex flex-col gap-2">
                          <div className="h-28 bg-[#F7F7F7] rounded-xl p-2 flex items-center justify-center">
                            <img src={p.image} alt={p.title} className="max-h-24 object-contain" />
                          </div>
                          <Link
                            to={`/product/${p.slug}`}
                            onClick={() => setCompareOpen(false)}
                            className="font-semibold text-[#0F1111] hover:text-[#C7511F] line-clamp-2"
                          >
                            {p.title}
                          </Link>
                          <div className="flex items-baseline gap-2">
                            <span className="font-headline text-[16px] font-bold text-[#0F1111]">
                              {formatINR(p.price)}
                            </span>
                            <span className="text-[11px] font-bold text-deal-red">
                              {p.discountPct}% off
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => addToCart(p)}
                            className="w-full py-1.5 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] text-[12px] font-medium"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-gray-600">Brand</td>
                    {compared.map((p) => (
                      <td key={p.id} className="py-2.5 px-4">
                        {p.brand} ({p.modelCode})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-gray-600">Rating</td>
                    {compared.map((p) => (
                      <td key={p.id} className="py-2.5 px-4">
                        ★ {p.rating.toFixed(1)} ({p.reviewCountLabel} reviews)
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-gray-600">Efficiency / Badge</td>
                    {compared.map((p) => (
                      <td key={p.id} className="py-2.5 px-4">
                        {p.specBadge} ({p.beeStars}-Star)
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-gray-600">Delivery</td>
                    {compared.map((p) => (
                      <td key={p.id} className="py-2.5 px-4 text-success font-medium">
                        {p.deliveryNote}
                      </td>
                    ))}
                  </tr>
                  {[0, 1, 2, 3].map((idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 pr-4 font-semibold text-gray-600">
                        {compared[0]?.specs[idx]?.label || `Spec ${idx + 1}`}
                      </td>
                      {compared.map((p) => (
                        <td key={p.id} className="py-2.5 px-4">
                          {p.specs[idx]?.value || '—'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
