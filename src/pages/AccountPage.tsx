import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { FALLBACK_IMAGE } from '../data/products';
import { useStore } from '../context/StoreContext';
import { AddAddressModal } from '../components/checkout/AddAddressModal';
import { AddCardModal } from '../components/checkout/AddCardModal';

export const AccountPage: React.FC = () => {
  const {
    user,
    setAuthModalOpen,
    logoutCustomer,
    updateCustomerProfile,
    orders,
    savedAddresses,
    addSavedAddress,
    removeSavedAddress,
    savedCards,
    addSavedCard,
    removeSavedCard,
    recentlyViewed,
    products,
    wishlist,
    setWishlistOpen,
  } = useStore();

  const [editingProfile, setEditingProfile] = useState(false);
  const [nameDraft, setNameDraft] = useState(user?.name || '');
  const [phoneDraft, setPhoneDraft] = useState(user?.phone || '');
  const [gstDraft, setGstDraft] = useState(user?.gstin || '');
  const [showAddrModal, setShowAddrModal] = useState(false);
  const [showCardModal, setShowCardModal] = useState(false);

  const recentProducts = recentlyViewed
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile({
      name: nameDraft.trim() || user?.name,
      phone: phoneDraft.trim() || user?.phone,
      gstin: gstDraft.trim().toUpperCase(),
    });
    setEditingProfile(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#0F1111]">
      <Header />

      <main className="flex-1 max-w-[1260px] w-full mx-auto px-page-margin py-8 flex flex-col gap-6">
        {!user ? (
          <div className="bg-white rounded-3xl p-10 text-center max-w-lg mx-auto shadow-sm flex flex-col items-center gap-4">
            <span className="material-symbols-outlined text-[52px] text-light-primary">
              account_circle
            </span>
            <h1 className="font-headline text-[24px] font-bold">Sign in to Your Account</h1>
            <p className="text-[14px] text-gray-500">
              Manage your orders, GST invoices, saved delivery addresses, cards, and wishlist.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setAuthModalOpen(true, 'login')}
                className="px-7 py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-semibold text-[13px]"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthModalOpen(true, 'signup')}
                className="px-7 py-2.5 rounded-full border border-gray-300 bg-white hover:bg-gray-50 font-semibold text-[13px]"
              >
                Create Account
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Top Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-headline text-[28px] font-bold">
                  Your Account · {user.name}
                </h1>
                <p className="text-[13px] text-gray-500">
                  {user.email} · {user.phone}
                  {user.gstin ? ` · GSTIN: ${user.gstin}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setNameDraft(user.name);
                    setPhoneDraft(user.phone);
                    setGstDraft(user.gstin || '');
                    setEditingProfile((v) => !v);
                  }}
                  className="px-4 py-2 rounded-full bg-white hover:bg-gray-100 text-[13px] font-semibold shadow-sm"
                >
                  {editingProfile ? 'Cancel Edit' : 'Edit Profile & GSTIN'}
                </button>
                <button
                  type="button"
                  onClick={logoutCustomer}
                  className="px-4 py-2 rounded-full border border-gray-300 bg-white hover:bg-gray-50 text-[13px] font-semibold text-deal-red"
                >
                  Sign Out
                </button>
              </div>
            </div>

            {editingProfile && (
              <form
                onSubmit={handleSaveProfile}
                className="bg-white rounded-2xl p-5 shadow-sm grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
              >
                <label className="flex flex-col gap-1 text-[12px]">
                  <span className="font-bold">Full Name</span>
                  <input
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    className="rounded-lg border border-gray-300 px-3 py-2 text-[13px]"
                  />
                </label>
                <label className="flex flex-col gap-1 text-[12px]">
                  <span className="font-bold">Phone Number</span>
                  <input
                    type="text"
                    value={phoneDraft}
                    onChange={(e) => setPhoneDraft(e.target.value)}
                    className="rounded-lg border border-gray-300 px-3 py-2 text-[13px]"
                  />
                </label>
                <label className="flex flex-col gap-1 text-[12px]">
                  <span className="font-bold">Business GSTIN (Optional)</span>
                  <input
                    type="text"
                    value={gstDraft}
                    onChange={(e) => setGstDraft(e.target.value)}
                    placeholder="27AABCR1234F1Z5"
                    className="rounded-lg border border-gray-300 px-3 py-2 font-mono text-[13px] uppercase"
                  />
                </label>
                <button
                  type="submit"
                  className="py-2.5 px-5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] font-semibold text-[13px]"
                >
                  Save Profile
                </button>
              </form>
            )}

            {/* Quick Action Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                to="/orders"
                className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#EEF3FA] text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">inventory_2</span>
                </span>
                <div>
                  <div className="font-headline text-[16px] font-bold">Your Orders</div>
                  <div className="text-[12px] text-gray-500">
                    {orders.length} order(s) &amp; GST invoices
                  </div>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setWishlistOpen(true)}
                className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4 text-left"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#FDEEE9] text-deal-red flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">favorite</span>
                </span>
                <div>
                  <div className="font-headline text-[16px] font-bold">Saved Wishlist</div>
                  <div className="text-[12px] text-gray-500">
                    {wishlist.length} item(s) saved for later
                  </div>
                </div>
              </button>

              <Link
                to="/cart"
                className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#FFF5D6] text-[#B45309] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">shopping_cart</span>
                </span>
                <div>
                  <div className="font-headline text-[16px] font-bold">Shopping Cart</div>
                  <div className="text-[12px] text-gray-500">View cart &amp; festive coupons</div>
                </div>
              </Link>

              <Link
                to="/catalog"
                className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#E9F7F4] text-[#007185] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    local_offer
                  </span>
                </span>
                <div>
                  <div className="font-headline text-[16px] font-bold">Today&apos;s Big Deals</div>
                  <div className="text-[12px] text-gray-500">Explore festive appliance offers</div>
                </div>
              </Link>
            </div>

            {/* Saved Addresses & Payment Methods */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Addresses */}
              <section className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-[18px] font-bold">Saved Delivery Addresses</h2>
                  <button
                    type="button"
                    onClick={() => setShowAddrModal(true)}
                    className="text-[13px] font-semibold text-[#007185] hover:underline"
                  >
                    + Add Address
                  </button>
                </div>
                <div className="flex flex-col gap-3">
                  {savedAddresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="rounded-xl bg-[#F8F9FB] p-4 flex items-start justify-between gap-3 text-[13px]"
                    >
                      <div>
                        <div className="font-bold">
                          {addr.fullName}{' '}
                          {addr.isDefault && (
                            <span className="ml-1 px-2 py-0.5 rounded-full bg-light-primary text-white text-[10px]">
                              DEFAULT
                            </span>
                          )}
                        </div>
                        <div className="text-gray-600 mt-0.5">
                          {addr.flat}, {addr.area}, {addr.city}, {addr.state} — {addr.pincode}
                        </div>
                        <div className="text-gray-500 text-[12px] mt-0.5">
                          Mobile: {addr.mobile}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeSavedAddress(addr.id)}
                        className="text-[12px] text-deal-red hover:underline shrink-0"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Saved Cards */}
              <section className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-[18px] font-bold">Saved Payment Methods</h2>
                  <button
                    type="button"
                    onClick={() => setShowCardModal(true)}
                    className="text-[13px] font-semibold text-[#007185] hover:underline"
                  >
                    + Add Card
                  </button>
                </div>
                <div className="flex flex-col gap-3">
                  {savedCards.map((card) => (
                    <div
                      key={card.id}
                      className="rounded-xl bg-[#F8F9FB] p-4 flex items-center justify-between gap-3 text-[13px]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 rounded bg-[#1A1F71] text-white text-[11px] font-bold">
                          {card.network}
                        </span>
                        <div>
                          <div className="font-bold">
                            {card.nickname} ·••• {card.last4}
                          </div>
                          <div className="text-[12px] text-gray-500">
                            Expires {card.expiryMonth}/{card.expiryYear}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeSavedCard(card.id)}
                        className="text-[12px] text-deal-red hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Recently Viewed Products */}
            {recentProducts.length > 0 && (
              <section className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                <h2 className="font-headline text-[18px] font-bold">Recently Viewed</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {recentProducts.map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.slug}`}
                      className="flex flex-col gap-2 group"
                    >
                      <div className="h-32 rounded-xl overflow-hidden bg-[#F7F7F7]">
                        <img
                          src={p.image}
                          alt={p.title}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <span className="text-[12px] font-medium line-clamp-2 group-hover:text-[#C7511F]">
                        {p.title}
                      </span>
                      <span className="text-[12px] font-semibold text-success">
                        In Stock ({p.stockCount}) · Price on Request
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <AddAddressModal
        open={showAddrModal}
        onClose={() => setShowAddrModal(false)}
        onSave={addSavedAddress}
      />
      <AddCardModal
        open={showCardModal}
        onClose={() => setShowCardModal(false)}
        onSave={addSavedCard}
      />

      <Footer />
    </div>
  );
};
