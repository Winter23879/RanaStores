import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useStore } from '../context/StoreContext';

export const CartPage: React.FC = () => {
  const {
    getProductById,
    cart,
    totalItems,
    updateQty,
    removeItem,
    setBuyNowItem,
  } = useStore();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setBuyNowItem(null);
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#0F1111]">
      <Header />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-page-margin py-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-headline text-[28px] font-bold text-[#0F1111]">
            Shopping Cart ({totalItems} {totalItems === 1 ? 'Item' : 'Items'})
          </h1>
          <Link
            to="/catalog"
            className="px-4 py-2 rounded-full bg-white hover:bg-gray-100 text-[13px] font-semibold text-amazon-teal shadow-sm"
          >
            Continue Shopping →
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-sm p-12 flex flex-col items-center text-center gap-4">
            <span className="material-symbols-outlined text-[52px] text-gray-300">
              shopping_cart
            </span>
            <h2 className="font-headline text-[22px] font-bold text-[#0F1111]">
              Your Rana Stores cart is empty
            </h2>
            <p className="text-[14px] text-gray-500 max-w-md">
              Browse Today&apos;s Big Deals for inverter ACs, BLDC ceiling fans, air coolers, and
              4K TVs.
            </p>
            <Link
              to="/catalog"
              className="px-7 py-3 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] text-[14px] font-semibold shadow-sm"
            >
              Browse Today&apos;s Deals
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Cols: Cart Items */}
            <section aria-label="Cart items" className="lg:col-span-8 flex flex-col gap-4">
              <div className="rounded-2xl bg-gradient-to-r from-[#FFF5D6] to-[#FFEBB3] text-[#0F1111] px-5 py-3.5 flex items-center gap-3 shadow-sm">
                <span className="material-symbols-outlined text-[22px] text-success">
                  local_shipping
                </span>
                <span className="text-[13px] font-semibold">
                  Your order qualifies for FREE 24-Hour Express Delivery &amp; Standard AC
                  Installation!
                </span>
              </div>

              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;

                return (
                  <article
                    key={item.key}
                    className="bg-white rounded-2xl shadow-sm p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="sm:col-span-3 h-28 bg-[#F5F6F8] rounded-xl p-2 flex items-center justify-center"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-24 object-contain"
                      />
                    </Link>

                    <div className="sm:col-span-6 flex flex-col gap-1">
                      <span className="text-[11px] font-bold text-amazon-teal uppercase">
                        {product.specBadge}
                        {item.variantLabel ? ` · ${item.variantLabel}` : ''}
                      </span>
                      <Link
                        to={`/product/${product.slug}`}
                        className="text-[16px] font-semibold text-[#0F1111] hover:text-[#C7511F]"
                      >
                        {product.title}
                      </Link>
                      <span className="text-[12px] font-medium text-success">
                        {product.deliveryNote}
                      </span>
                      <div className="flex items-center gap-3 pt-2">
                        <div className="inline-flex items-center rounded-full border-2 border-amazon-yellow bg-white px-1.5 h-8">
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#0F1111] hover:text-deal-red"
                          >
                            <span className="material-symbols-outlined text-[16px]">
                              {item.quantity === 1 ? 'delete' : 'remove'}
                            </span>
                          </button>
                          <span className="px-3 font-mono text-[13px] font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#0F1111] hover:text-amazon-teal"
                          >
                            <span className="material-symbols-outlined text-[16px]">add</span>
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="text-[12px] font-medium text-amazon-teal hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </div>

                    <div className="sm:col-span-3 flex flex-col sm:items-end gap-0.5">
                      <span className="font-headline text-[15px] font-bold text-[#007185]">
                        Price on Request
                      </span>
                      <span className="text-[12px] font-semibold text-success">
                        In Stock ({product.stockCount} available)
                      </span>
                    </div>
                  </article>
                );
              })}
            </section>

            {/* Right 4 Cols: Enquiry Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-32 bg-white rounded-3xl shadow-sm p-6 flex flex-col gap-5">
              <h2 className="font-headline text-[20px] font-bold text-[#0F1111] pb-3 border-b border-gray-100">
                Enquiry Summary
              </h2>

              <dl className="flex flex-col gap-2.5 pt-1 text-[14px]">
                <div className="flex items-center justify-between">
                  <dt className="text-gray-500">Total Selected Units</dt>
                  <dd className="font-mono font-semibold tabular-nums">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-gray-500">Store Pricing</dt>
                  <dd className="font-semibold text-[#007185] text-[13px]">Quote on Request</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-gray-500">Delivery &amp; Installation</dt>
                  <dd className="font-bold text-success text-[13px]">Available</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full py-3.5 px-6 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] font-body text-[15px] font-medium shadow-sm transition-colors"
              >
                Proceed to Store Enquiry / Booking
              </button>

              <div className="flex items-center justify-center gap-2 text-gray-500 text-[12px]">
                <span className="material-symbols-outlined text-[16px]">verified_user</span>
                <span>100% Safe Payments · UPI, Cards &amp; No-Cost EMI</span>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
