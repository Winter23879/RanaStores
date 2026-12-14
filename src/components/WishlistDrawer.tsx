import React from 'react';
import { Link } from 'react-router-dom';
import { formatINR } from '../data/products';
import { useStore } from '../context/StoreContext';

export const WishlistDrawer: React.FC = () => {
  const { products, wishlist, wishlistOpen, setWishlistOpen, toggleWishlist, addToCart } = useStore();

  if (!wishlistOpen) return null;

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-end"
      onClick={() => setWishlistOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-deal-red text-[22px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              favorite
            </span>
            <h2 className="font-headline text-title-lg text-[#0F1111]">
              Saved Items ({savedProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {savedProducts.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 gap-3">
              <span className="material-symbols-outlined text-[48px] text-gray-300">
                favorite_border
              </span>
              <p className="text-[15px] font-semibold text-[#0F1111]">No saved electronics yet</p>
              <p className="text-[13px] text-gray-500 max-w-xs">
                Tap the heart icon on any AC, BLDC fan, or TV to save it for price drops.
              </p>
              <Link
                to="/catalog"
                onClick={() => setWishlistOpen(false)}
                className="mt-2 px-6 py-2.5 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] text-[13px] font-semibold"
              >
                Explore Today&apos;s Deals
              </Link>
            </div>
          ) : (
            savedProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-3.5 p-3 rounded-2xl bg-[#F7F7F7] items-center"
              >
                <Link
                  to={`/product/${product.slug}`}
                  onClick={() => setWishlistOpen(false)}
                  className="w-20 h-20 rounded-xl bg-white p-2 flex items-center justify-center shrink-0"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={() => setWishlistOpen(false)}
                    className="text-[13px] font-semibold text-[#0F1111] hover:text-[#C7511F] line-clamp-2"
                  >
                    {product.title}
                  </Link>
                  <div className="flex items-baseline gap-2">
                    <span className="font-headline text-[15px] font-bold text-[#0F1111] tabular-nums">
                      {formatINR(product.price)}
                    </span>
                    <span className="text-[11px] text-gray-500 line-through tabular-nums">
                      {formatINR(product.mrp)}
                    </span>
                    <span className="text-[11px] font-bold text-deal-red">
                      {product.discountPct}% off
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="px-4 py-1.5 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] text-[12px] font-medium"
                    >
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="text-[12px] text-gray-500 hover:text-deal-red px-2 py-1"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
};
