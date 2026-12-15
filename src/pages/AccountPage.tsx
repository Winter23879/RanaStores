import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { FALLBACK_IMAGE } from '../data/products';
import { useStore } from '../context/StoreContext';
import { AddAddressModal } from '../components/checkout/AddAddressModal';
import { AddCardModal } from '../components/checkout/AddCardModal';

type DashboardTab =
  | 'overview'
  | 'orders'
  | 'addresses'
  | 'cards'
  | 'wishlist'
  | 'profile'
  | 'support';

export const AccountPage: React.FC = () => {
  const {
    user,
    setAuthModalOpen,
    logoutCustomer,
    updateCustomerProfile,
    orders,
    updateOrderStatus,
    getProductById,
    savedAddresses,
    addSavedAddress,
    removeSavedAddress,
    savedCards,
    addSavedCard,
    removeSavedCard,
    recentlyViewed,
    products,
    wishlist,
    toggleWishlist,
    addToCart,
  } = useStore();

  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [nameDraft, setNameDraft] = useState(user?.name || '');
  const [phoneDraft, setPhoneDraft] = useState(user?.phone || '');
  const [gstDraft, setGstDraft] = useState(user?.gstin || '');
  const [profileSaved, setProfileSaved] = useState(false);
  const [showAddrModal, setShowAddrModal] = useState(false);
  const [showCardModal, setShowCardModal] = useState(false);

  const recentProducts = recentlyViewed
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const wishlistProducts = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile({
      name: nameDraft.trim() || user?.name,
      phone: phoneDraft.trim() || user?.phone,
      gstin: gstDraft.trim().toUpperCase(),
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const navItems: { id: DashboardTab; label: string; icon: string; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: 'dashboard' },
    { id: 'orders', label: 'My Orders & Bookings', icon: 'inventory_2', badge: orders.length },
    { id: 'wishlist', label: 'Saved Wishlist', icon: 'favorite', badge: wishlistProducts.length },
    { id: 'addresses', label: 'Saved Addresses', icon: 'location_on', badge: savedAddresses.length },
    { id: 'cards', label: 'Payment Methods', icon: 'credit_card', badge: savedCards.length },
    { id: 'profile', label: 'Profile & GSTIN', icon: 'person' },
    { id: 'support', label: 'Store Support', icon: 'support_agent' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#0F1111]">
      <Header />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-page-margin py-8 flex flex-col gap-6">
        {!user ? (
          <div className="bg-white rounded-3xl p-10 text-center max-w-lg mx-auto shadow-sm border border-gray-100 flex flex-col items-center gap-4 my-6">
            <div className="w-16 h-16 rounded-2xl bg-[#EEF3FA] text-[#002046] flex items-center justify-center">
              <span className="material-symbols-outlined text-[36px]">account_circle</span>
            </div>
            <h1 className="font-headline text-[24px] font-bold">Customer Login &amp; Dashboard</h1>
            <p className="text-[14px] text-gray-500">
              Sign in or create an account to track your orders &amp; bookings, manage delivery
              addresses, save appliances to your wishlist, and update your GSTIN.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setAuthModalOpen(true, 'login')}
                className="px-7 py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-semibold text-[13px] border border-[#FCD200]"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar */}
            <aside className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-4 lg:sticky lg:top-28">
              <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                <div className="w-11 h-11 rounded-full bg-[#002046] text-white font-headline font-bold text-[18px] flex items-center justify-center shrink-0">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="font-headline font-bold text-[15px] truncate">{user.name}</div>
                  <div className="text-[12px] text-gray-500 truncate">{user.email}</div>
                </div>
              </div>

              <nav className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
                {navItems.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-[13px] font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#002046] text-white font-semibold'
                          : 'text-[#0F1111] hover:bg-[#F5F6F8]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                        <span>{item.label}</span>
                      </span>
                      {typeof item.badge === 'number' && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            active ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={logoutCustomer}
                className="mt-1 w-full py-2 rounded-xl border border-gray-200 hover:bg-red-50 hover:text-deal-red hover:border-red-200 text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">logout</span>
                <span>Sign Out</span>
              </button>
            </aside>

            {/* Main Dashboard Content */}
            <div className="lg:col-span-9 flex flex-col gap-6">
              {/* OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <>
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h1 className="font-headline text-[24px] font-bold">
                        Welcome back, {user.name}
                      </h1>
                      <p className="text-[13px] text-gray-500 mt-0.5">
                        {user.phone} {user.gstin ? `· GSTIN: ${user.gstin}` : '· Personal Account'}
                      </p>
                    </div>
                    <Link
                      to="/catalog"
                      className="px-5 py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-semibold text-[13px] border border-[#FCD200]"
                    >
                      Browse Store Catalog
                    </Link>
                  </div>

                  {/* KPI Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab('orders')}
                      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-left hover:shadow-md transition-shadow"
                    >
                      <div className="text-[12px] text-gray-500">Orders &amp; Bookings</div>
                      <div className="font-headline text-[28px] font-bold text-[#002046] mt-1">
                        {orders.length}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('wishlist')}
                      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-left hover:shadow-md transition-shadow"
                    >
                      <div className="text-[12px] text-gray-500">Saved Wishlist</div>
                      <div className="font-headline text-[28px] font-bold text-deal-red mt-1">
                        {wishlistProducts.length}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('addresses')}
                      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-left hover:shadow-md transition-shadow"
                    >
                      <div className="text-[12px] text-gray-500">Saved Addresses</div>
                      <div className="font-headline text-[28px] font-bold text-[#007185] mt-1">
                        {savedAddresses.length}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('cards')}
                      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-left hover:shadow-md transition-shadow"
                    >
                      <div className="text-[12px] text-gray-500">Payment Methods</div>
                      <div className="font-headline text-[28px] font-bold text-success mt-1">
                        {savedCards.length}
                      </div>
                    </button>
                  </div>

                  {/* Recent Orders Preview */}
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-headline text-[18px] font-bold">Recent Orders</h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('orders')}
                        className="text-[12px] font-semibold text-[#007185] hover:underline"
                      >
                        View all →
                      </button>
                    </div>
                    {orders.length === 0 ? (
                      <p className="text-[13px] text-gray-500">No orders placed yet.</p>
                    ) : (
                      <div className="divide-y divide-gray-100">
                        {orders.slice(0, 2).map((o) => (
                          <div
                            key={o.id}
                            className="py-3 flex flex-wrap items-center justify-between gap-3 text-[13px]"
                          >
                            <div>
                              <span className="font-mono font-bold">#{o.id}</span> ·{' '}
                              <span className="text-gray-500">{o.date}</span>
                              <div className="text-[12px] text-gray-500 mt-0.5">
                                {o.items.length} item(s) · {o.installSlot}
                              </div>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                                o.status === 'Cancelled'
                                  ? 'bg-deal-red/10 text-deal-red'
                                  : 'bg-success/10 text-success'
                              }`}
                            >
                              {o.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>

                  {/* Recently Viewed */}
                  {recentProducts.length > 0 && (
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4">
                      <h2 className="font-headline text-[18px] font-bold">Recently Viewed</h2>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {recentProducts.slice(0, 4).map((p) => (
                          <Link
                            key={p.id}
                            to={`/product/${p.slug}`}
                            className="group flex flex-col gap-2"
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
                            <span className="text-[11px] font-semibold text-success">
                              In Stock ({p.stockCount}) · Price on Request
                            </span>
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}
                </>
              )}

              {/* ORDERS TAB */}
              {activeTab === 'orders' && (
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-headline text-[20px] font-bold">
                      My Orders &amp; Store Bookings ({orders.length})
                    </h2>
                    <Link
                      to="/orders"
                      className="text-[12px] font-semibold text-[#007185] hover:underline"
                    >
                      Open Full Invoices Page →
                    </Link>
                  </div>
                  {orders.length === 0 ? (
                    <p className="text-[13px] text-gray-500">You have no orders yet.</p>
                  ) : (
                    <div className="flex flex-col gap-4">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="rounded-xl border border-gray-200 p-4 flex flex-col gap-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                            <div>
                              <span className="font-mono font-bold">#{order.id}</span> ·{' '}
                              <span className="text-gray-500">{order.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span
                                className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                                  order.status === 'Cancelled'
                                    ? 'bg-deal-red/10 text-deal-red'
                                    : 'bg-success/10 text-success'
                                }`}
                              >
                                {order.status}
                              </span>
                              {order.status !== 'Delivered' &&
                                order.status !== 'Delivered & Installed' &&
                                order.status !== 'Cancelled' && (
                                  <button
                                    type="button"
                                    onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                                    className="px-3 py-1 rounded-full border border-red-200 text-deal-red hover:bg-red-50 text-[11px] font-semibold"
                                  >
                                    Cancel
                                  </button>
                                )}
                            </div>
                          </div>
                          <div className="divide-y divide-gray-100">
                            {order.items.map((item) => {
                              const prod = getProductById(item.productId);
                              if (!prod) return null;
                              return (
                                <div key={item.key} className="py-2 flex items-center gap-3">
                                  <img
                                    src={prod.image}
                                    alt={prod.title}
                                    className="w-12 h-12 rounded-lg object-contain bg-[#F7F7F7] p-1"
                                  />
                                  <div className="min-w-0 flex-1">
                                    <Link
                                      to={`/product/${prod.slug}`}
                                      className="text-[13px] font-semibold hover:text-[#C7511F] line-clamp-1"
                                    >
                                      {prod.title}
                                    </Link>
                                    <div className="text-[12px] text-gray-500">
                                      Qty: {item.quantity} · Price on Request
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* WISHLIST TAB */}
              {activeTab === 'wishlist' && (
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4">
                  <h2 className="font-headline text-[20px] font-bold">
                    Saved Wishlist ({wishlistProducts.length})
                  </h2>
                  {wishlistProducts.length === 0 ? (
                    <p className="text-[13px] text-gray-500">
                      Your wishlist is empty. Save appliances while browsing the catalog!
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {wishlistProducts.map((p) => (
                        <div
                          key={p.id}
                          className="rounded-xl border border-gray-200 p-3 flex flex-col justify-between gap-3"
                        >
                          <Link to={`/product/${p.slug}`} className="flex flex-col gap-2">
                            <div className="h-36 rounded-lg bg-[#F7F7F7] overflow-hidden flex items-center justify-center">
                              <img
                                src={p.image}
                                alt={p.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="text-[13px] font-semibold line-clamp-2 hover:text-[#C7511F]">
                              {p.title}
                            </div>
                            <div className="text-[12px] font-semibold text-success">
                              In Stock ({p.stockCount}) · Price on Request
                            </div>
                          </Link>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => addToCart(p)}
                              className="flex-1 py-1.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[12px] font-semibold"
                            >
                              Add to Enquiry
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(p.id)}
                              className="px-3 py-1.5 rounded-full border border-gray-200 text-[12px] text-deal-red hover:bg-red-50"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* ADDRESSES TAB */}
              {activeTab === 'addresses' && (
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-headline text-[20px] font-bold">Saved Addresses</h2>
                    <button
                      type="button"
                      onClick={() => setShowAddrModal(true)}
                      className="px-4 py-1.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[12px] font-semibold"
                    >
                      + Add Address
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {savedAddresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="rounded-xl border border-gray-200 p-4 text-[13px] flex justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold">
                            {addr.fullName}{' '}
                            {addr.isDefault && (
                              <span className="ml-1 text-[10px] px-2 py-0.5 rounded-full bg-[#EEF3FA] text-[#002046]">
                                Default
                              </span>
                            )}
                          </div>
                          <div className="text-gray-600 mt-1">
                            {addr.flat}, {addr.area}, {addr.city}, {addr.state} — {addr.pincode}
                          </div>
                          <div className="text-gray-500 text-[12px] mt-1">
                            Phone: {addr.mobile}
                          </div>
                        </div>
                        {savedAddresses.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeSavedAddress(addr.id)}
                            className="text-[12px] text-deal-red hover:underline self-start"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* CARDS TAB */}
              {activeTab === 'cards' && (
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-headline text-[20px] font-bold">Saved Payment Methods</h2>
                    <button
                      type="button"
                      onClick={() => setShowCardModal(true)}
                      className="px-4 py-1.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[12px] font-semibold"
                    >
                      + Add Card
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {savedCards.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl border border-gray-200 p-4 text-[13px] flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold">
                            {c.network} ending in •••• {c.last4}
                          </div>
                          <div className="text-gray-500 text-[12px]">
                            {c.nickname} · Expires {c.expiryMonth}/{c.expiryYear}
                          </div>
                        </div>
                        {savedCards.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeSavedCard(c.id)}
                            className="text-[12px] text-deal-red hover:underline"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* PROFILE & GSTIN TAB */}
              {activeTab === 'profile' && (
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4">
                  <h2 className="font-headline text-[20px] font-bold">Profile &amp; GSTIN</h2>
                  <form
                    onSubmit={handleSaveProfile}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px] max-w-2xl"
                  >
                    <label className="flex flex-col gap-1">
                      <span className="font-bold">Full Name</span>
                      <input
                        type="text"
                        value={nameDraft}
                        onChange={(e) => setNameDraft(e.target.value)}
                        className="rounded-xl border border-gray-300 px-3 py-2"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-bold">Mobile Number</span>
                      <input
                        type="tel"
                        value={phoneDraft}
                        onChange={(e) => setPhoneDraft(e.target.value)}
                        className="rounded-xl border border-gray-300 px-3 py-2"
                      />
                    </label>
                    <label className="flex flex-col gap-1 sm:col-span-2">
                      <span className="font-bold">Business GSTIN (optional, for 18% GST credit)</span>
                      <input
                        type="text"
                        value={gstDraft}
                        onChange={(e) => setGstDraft(e.target.value)}
                        placeholder="e.g. 27AABCR1234F1Z5"
                        className="rounded-xl border border-gray-300 px-3 py-2 font-mono uppercase"
                      />
                    </label>
                    <div className="sm:col-span-2 flex items-center gap-3">
                      <button
                        type="submit"
                        className="px-6 py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] font-semibold text-[13px]"
                      >
                        Save Profile
                      </button>
                      {profileSaved && (
                        <span className="text-[12px] font-semibold text-success">
                          ✓ Profile updated!
                        </span>
                      )}
                    </div>
                  </form>
                </section>
              )}

              {/* SUPPORT TAB */}
              {activeTab === 'support' && (
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4 text-[13px]">
                  <h2 className="font-headline text-[20px] font-bold">Rana Stores Support</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-[#F8F9FB] p-4 flex flex-col gap-1">
                      <span className="font-bold text-[14px]">Store Quote &amp; Sales Desk</span>
                      <span className="text-gray-600">Call / WhatsApp: 1800-202-7262</span>
                      <span className="text-gray-500 text-[12px]">Mon–Sun · 9:30 AM – 9:00 PM</span>
                    </div>
                    <div className="rounded-xl bg-[#F8F9FB] p-4 flex flex-col gap-1">
                      <span className="font-bold text-[14px]">Installation &amp; Warranty</span>
                      <span className="text-gray-600">
                        Same-day technician scheduling for ACs, TVs, Washing Machines &amp; Chimneys.
                      </span>
                    </div>
                  </div>
                </section>
              )}
            </div>
          </div>
        )}
      </main>

      <AddAddressModal
        open={showAddrModal}
        onClose={() => setShowAddrModal(false)}
        onSave={(addr) => {
          addSavedAddress(addr);
          setShowAddrModal(false);
        }}
      />
      <AddCardModal
        open={showCardModal}
        onClose={() => setShowCardModal(false)}
        onSave={(card) => {
          addSavedCard(card);
          setShowCardModal(false);
        }}
      />

      <Footer />
    </div>
  );
};
