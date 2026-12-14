import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#16191D] text-white/90 mt-auto">
      {/* Newsletter / Deal Alert Bar */}
      <div className="bg-[#002046] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-page-margin py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-headline text-[18px] font-bold text-white">
              Get Early Access to Festive AC &amp; BLDC Fan Price Drops
            </h3>
            <p className="text-[13px] text-white/75">
              Instant WhatsApp &amp; email alerts on bank cashback offers and clearance bundles.
            </p>
          </div>
          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success text-white text-[13px] font-semibold">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>Subscribed! Watch your inbox for DIWALI10 alerts.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for deal alerts"
                className="w-full md:w-72 px-4 py-2.5 rounded-full bg-white text-[#0F1111] text-[13px] focus:outline-none focus:ring-2 focus:ring-festival-gold"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] text-[13px] font-semibold whitespace-nowrap transition-colors"
              >
                Notify Me
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-page-margin py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-b border-white/10">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-festival-gold text-[#0F1111] flex items-center justify-center font-headline font-bold">
              R
            </span>
            <span className="font-headline text-title-lg text-white">Rana Stores</span>
          </div>
          <p className="font-body text-[13px] text-white/70 leading-relaxed">
            India&apos;s trusted neighborhood &amp; online electronics store for inverter ACs,
            BLDC fans, coolers, and home appliances since 1998.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-body text-[14px] font-bold text-white mb-1">Shop Categories</span>
          <Link to="/catalog?cat=Air%20Conditioners" className="text-[13px] text-white/75 hover:text-festival-gold">
            Air Conditioners
          </Link>
          <Link
            to="/catalog?cat=Refrigerators"
            className="text-[13px] text-white/75 hover:text-festival-gold"
          >
            Refrigerators
          </Link>
          <Link
            to="/catalog?cat=Smart%20TVs"
            className="text-[13px] text-white/75 hover:text-festival-gold"
          >
            Smart TVs
          </Link>
          <Link to="/catalog?cat=Smartphones" className="text-[13px] text-white/75 hover:text-festival-gold">
            Smartphones
          </Link>
          <Link
            to="/catalog?cat=Laptops%20%26%20Tablets"
            className="text-[13px] text-white/75 hover:text-festival-gold"
          >
            Laptops &amp; Tablets
          </Link>
          <Link
            to="/catalog?cat=Kitchen%20Appliances"
            className="text-[13px] text-white/75 hover:text-festival-gold"
          >
            Kitchen Appliances
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-body text-[14px] font-bold text-white mb-1">Customer Care</span>
          <Link to="/account" className="text-[13px] text-white/75 hover:text-festival-gold">
            Your Account &amp; Addresses
          </Link>
          <Link to="/orders" className="text-[13px] text-white/75 hover:text-festival-gold">
            Track Order &amp; Installation
          </Link>
          <Link to="/cart" className="text-[13px] text-white/75 hover:text-festival-gold">
            Shopping Cart &amp; Coupons
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-body text-[14px] font-bold text-white">Payments &amp; Support</span>
          <div className="flex flex-wrap gap-1.5">
            {['UPI', 'RuPay', 'Visa', 'Mastercard', 'HDFC EMI', 'GST Invoice'].map((badge) => (
              <span
                key={badge}
                className="px-2.5 py-1 rounded-md bg-white/10 text-[11px] font-medium text-white/85"
              >
                {badge}
              </span>
            ))}
          </div>
          <span className="font-mono text-[12px] text-festival-gold">
            Toll-Free: 1800-202-7262
          </span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-page-margin py-4 flex flex-wrap items-center justify-between gap-2 text-[12px] text-white/60">
        <span>© 2026 Rana Stores Electronics Pvt. Ltd. All rights reserved.</span>
        <span>Prices inclusive of GST · Pan-India Express Shipping</span>
      </div>
    </footer>
  );
};
