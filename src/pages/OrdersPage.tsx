import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { formatINR } from '../data/products';
import { OrderRecord, useStore } from '../context/StoreContext';

export const OrdersPage: React.FC = () => {
  const { orders, getProductById, updateOrderStatus } = useStore();
  const [invoiceOrder, setInvoiceOrder] = useState<OrderRecord | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#0F1111]">
      <Header />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-page-margin py-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg text-[#0F1111]">
              Your Orders &amp; GST Invoices
            </h1>
            <p className="text-[14px] text-gray-600">
              Track installation slots, download GST tax invoices, or reorder appliances.
            </p>
          </div>
          <Link
            to="/catalog"
            className="px-6 py-2.5 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] text-[13px] font-semibold"
          >
            Shop Today&apos;s Deals
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <article
              key={order.id}
              className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100"
            >
              <div className="bg-[#F8F9FB] px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 text-[13px]">
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <div className="text-[11px] uppercase text-gray-500">Order Placed</div>
                    <div className="font-semibold">{order.date}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase text-gray-500">Total</div>
                    <div className="font-mono font-bold tabular-nums">
                      {formatINR(order.totalPaid)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase text-gray-500">Payment</div>
                    <div className="font-medium">{order.paymentMethod}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[12px] text-gray-600">#{order.id}</span>
                  <button
                    type="button"
                    onClick={() => setInvoiceOrder(order)}
                    className="px-4 py-1.5 rounded-full border border-gray-300 bg-white hover:bg-gray-50 text-[12px] font-semibold"
                  >
                    View GST Invoice
                  </button>
                </div>
              </div>

              <div className="p-6 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold ${
                      order.status === 'Cancelled'
                        ? 'bg-deal-red/10 text-deal-red'
                        : 'bg-success/10 text-success'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        order.status === 'Cancelled' ? 'bg-deal-red' : 'bg-success'
                      }`}
                    />
                    {order.status}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-[13px] text-gray-600">
                      Installation: <strong className="text-[#0F1111]">{order.installSlot}</strong>
                    </span>
                    {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                      <button
                        type="button"
                        onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                        className="px-3 py-1 rounded-full border border-red-200 text-deal-red hover:bg-red-50 text-[12px] font-semibold transition-colors"
                      >
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>

                <div className="divide-y divide-gray-100">
                  {order.items.map((item) => {
                    const prod = getProductById(item.productId);
                    if (!prod) return null;
                    return (
                      <div key={item.key} className="py-3 flex items-center gap-4">
                        <Link
                          to={`/product/${prod.slug}`}
                          className="w-20 h-20 rounded-xl bg-[#F7F7F7] p-2 flex items-center justify-center shrink-0"
                        >
                          <img
                            src={prod.image}
                            alt={prod.title}
                            className="max-h-full max-w-full object-contain"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <Link
                            to={`/product/${prod.slug}`}
                            className="font-semibold text-[15px] text-[#0F1111] hover:text-[#C7511F]"
                          >
                            {prod.title}
                          </Link>
                          <div className="text-[13px] text-gray-500 mt-0.5">
                            Qty: {item.quantity} · {formatINR(item.unitPrice)} each
                          </div>
                        </div>
                        <Link
                          to={`/product/${prod.slug}`}
                          className="px-5 py-2 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] text-[12px] font-semibold shrink-0"
                        >
                          Buy it again
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {invoiceOrder && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setInvoiceOrder(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <div>
                <h2 className="font-headline text-title-lg">Tax Invoice · #{invoiceOrder.id}</h2>
                <p className="text-[12px] text-gray-500">
                  Rana Stores Electronics Pvt. Ltd. · GSTIN: 27AABCR9821K1Z8
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInvoiceOrder(null)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="text-[13px] text-gray-700 space-y-1">
              <div>
                <strong>Billed To:</strong> Aarav Mehta
              </div>
              <div>
                <strong>Delivery Address:</strong> {invoiceOrder.address}
              </div>
              <div>
                <strong>Invoice Date:</strong> {invoiceOrder.date}
              </div>
            </div>
            <div className="bg-[#F7F7F7] rounded-xl p-4 text-[13px] space-y-2">
              <div className="flex justify-between">
                <span>Taxable Value (Excl. 18% GST)</span>
                <span className="font-mono">
                  {formatINR(Math.round(invoiceOrder.totalPaid / 1.18))}
                </span>
              </div>
              <div className="flex justify-between">
                <span>CGST (9%) + SGST (9%)</span>
                <span className="font-mono">
                  {formatINR(invoiceOrder.totalPaid - Math.round(invoiceOrder.totalPaid / 1.18))}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200 font-bold text-[15px]">
                <span>Total Invoice Amount</span>
                <span className="font-mono">{formatINR(invoiceOrder.totalPaid)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full py-2.5 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] font-semibold text-[13px]"
            >
              Print / Save PDF Invoice
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};
