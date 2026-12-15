import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';

const PINCODE_CITIES: Record<string, string> = {
  '400001': 'Mumbai 400001',
  '400050': 'Mumbai 400050',
  '110001': 'New Delhi 110001',
  '560001': 'Bengaluru 560001',
  '411001': 'Pune 411001',
  '524004': 'Nellore 524004',
};

export const Header: React.FC = () => {
  const {
    totalItems,
    pincode,
    setPincode,
    wishlist,
    setWishlistOpen,
    user,
    setAuthModalOpen,
    logoutCustomer,
  } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [searchCat, setSearchCat] = useState('all');
  const [searchText, setSearchText] = useState('');
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinDraft, setPinDraft] = useState(pincode);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const cityLabel = PINCODE_CITIES[pincode] || `PIN ${pincode}`;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCat && searchCat !== 'all') params.set('cat', searchCat);
    if (searchText.trim()) params.set('q', searchText.trim());
    navigate(`/catalog${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const handlePinSave = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pinDraft.replace(/\D/g, '').slice(0, 6);
    if (clean.length === 6) {
      setPincode(clean);
      setShowPinModal(false);
    }
  };

  const isCatalog = location.pathname.startsWith('/catalog');

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Announcement Strip */}
      <div className="bg-[#001633] text-white/90 text-[11px] py-1 px-page-margin hidden sm:block">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <span>
            ⚡ Festive Cooling Sale Live: <strong>Extra ₹3,000 Instant Cashback</strong> on HDFC
            &amp; ICICI Cards · Code <span className="font-mono text-festival-gold">DIWALI10</span>
          </span>
          <div className="flex items-center gap-4 text-white/75">
            <span>24-Hr Express Delivery</span>
            <span>·</span>
            <span>Free Standard AC Install</span>
            <span>·</span>
            <span>GST Input Invoice</span>
          </div>
        </div>
      </div>

      {/* Main Utility & Search Tier */}
      <div className="bg-light-primary text-light-on-primary">
        <div className="max-w-[1440px] mx-auto px-page-margin py-2.5 flex items-center justify-between gap-4 lg:gap-6">
          {/* Brand & Pincode */}
          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/"
              className="flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-festival-gold rounded-lg"
            >
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-festival-gold to-festival-marigold text-on-festival-gold flex items-center justify-center font-headline text-title-lg shadow-sm">
                R
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-title-lg leading-none text-white tracking-tight">
                  Rana Stores
                </span>
                <span className="font-body text-[11px] text-light-inverse-primary">
                  Appliances &amp; Cooling
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => {
                setPinDraft(pincode);
                setShowPinModal(true);
              }}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] text-festival-gold" aria-hidden="true">
                location_on
              </span>
              <div className="flex flex-col items-start text-left">
                <span className="font-body text-[10px] text-light-inverse-primary leading-none">
                  Deliver to
                </span>
                <span className="font-body text-[12px] font-semibold text-white">
                  {cityLabel}
                </span>
              </div>
            </button>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex-1 max-w-2xl flex items-center bg-white rounded-lg overflow-hidden shadow-sm ring-1 ring-white/10 focus-within:ring-2 focus-within:ring-festival-gold"
          >
            <select
              aria-label="Category"
              value={searchCat}
              onChange={(e) => setSearchCat(e.target.value)}
              className="hidden sm:block bg-[#F3F4F6] text-[#0F1111] border-0 border-r border-gray-200 px-3 py-2.5 font-body text-[12px] font-medium focus:outline-none cursor-pointer"
            >
              <option value="all">All</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search ACs, Refrigerators, Smart TVs, Phones, Laptops..."
              className="w-full border-0 bg-white px-3.5 py-2.5 font-body text-[14px] text-[#0F1111] placeholder:text-gray-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search products"
              className="bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] px-4 py-2.5 flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">search</span>
            </button>
          </form>

          {/* Account, Wishlist, Cart */}
          <nav aria-label="Account and cart" className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className="relative"
              onMouseEnter={() => setAccountMenuOpen(true)}
              onMouseLeave={() => setAccountMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => (user ? navigate('/account') : setAuthModalOpen(true, 'login'))}
                className="flex flex-col items-start px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-left"
              >
                <span className="font-body text-[11px] text-light-inverse-primary leading-none">
                  {user ? `Hello, ${user.name.split(' ')[0]}` : 'Hello, Sign in'}
                </span>
                <span className="font-body text-[13px] font-semibold text-white flex items-center gap-0.5">
                  <span>Account &amp; Lists</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_drop_down</span>
                </span>
              </button>

              {accountMenuOpen && (
                <div className="absolute right-0 top-full pt-1 z-50 w-64">
                  <div className="bg-white text-[#0F1111] rounded-xl shadow-2xl border border-gray-200 p-4 flex flex-col gap-2.5 text-[13px]">
                    {!user ? (
                      <div className="flex flex-col gap-2 pb-3 border-b border-gray-100 text-center">
                        <button
                          type="button"
                          onClick={() => {
                            setAccountMenuOpen(false);
                            setAuthModalOpen(true, 'login');
                          }}
                          className="w-full py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] font-semibold text-[#0F1111]"
                        >
                          Sign In
                        </button>
                        <span className="text-[11px] text-gray-500">
                          New customer?{' '}
                          <button
                            type="button"
                            onClick={() => {
                              setAccountMenuOpen(false);
                              setAuthModalOpen(true, 'signup');
                            }}
                            className="text-[#007185] hover:underline font-semibold"
                          >
                            Start here.
                          </button>
                        </span>
                      </div>
                    ) : (
                      <div className="pb-2 border-b border-gray-100 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-[14px]">{user.name}</div>
                          <div className="text-[11px] text-gray-500 truncate max-w-[160px]">
                            {user.email}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            logoutCustomer();
                            setAccountMenuOpen(false);
                          }}
                          className="text-[11px] text-deal-red hover:underline font-semibold"
                        >
                          Sign out
                        </button>
                      </div>
                    )}

                    <Link
                      to="/account"
                      onClick={() => setAccountMenuOpen(false)}
                      className="hover:text-[#C7511F] hover:underline"
                    >
                      Your Account &amp; Saved Addresses
                    </Link>
                    <Link
                      to="/orders"
                      onClick={() => setAccountMenuOpen(false)}
                      className="hover:text-[#C7511F] hover:underline"
                    >
                      Your Orders &amp; GST Invoices
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        setWishlistOpen(true);
                      }}
                      className="text-left hover:text-[#C7511F] hover:underline"
                    >
                      Your Wish List ({wishlist.length})
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Saved items"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[21px]">favorite</span>
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-festival-gold text-[#0F1111] font-mono text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <Link
              to="/cart"
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full transition-colors ${
                location.pathname === '/cart'
                  ? 'bg-amazon-yellow text-[#0F1111] font-semibold'
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                shopping_cart
              </span>
              <span className="hidden sm:inline font-body text-[13px] font-semibold">Cart</span>
              <span
                role="status"
                className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full font-mono text-[11px] font-bold tabular-nums ${
                  location.pathname === '/cart'
                    ? 'bg-[#0F1111] text-white'
                    : 'bg-amazon-yellow text-[#0F1111]'
                }`}
              >
                {totalItems}
              </span>
            </Link>
          </nav>
        </div>
      </div>

      {/* Secondary Category & Festival Strip */}
      <div className="bg-light-primary-container text-light-on-primary-container border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-page-margin py-2 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <nav aria-label="Primary categories" className="flex items-center gap-5 shrink-0">
            <Link
              to="/catalog"
              className={`inline-flex items-center gap-1.5 font-body text-[13px] font-medium whitespace-nowrap ${
                isCatalog ? 'text-festival-gold font-semibold' : 'text-white/95 hover:text-festival-gold'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                apps
              </span>
              <span>All Deals &amp; Catalog</span>
            </Link>
            <Link
              to="/catalog?cat=Air%20Conditioners"
              className="font-body text-[13px] text-white/90 hover:text-festival-gold whitespace-nowrap"
            >
              Air Conditioners
            </Link>
            <Link
              to="/catalog?cat=Refrigerators%20%26%20Freezers"
              className="font-body text-[13px] text-white/90 hover:text-festival-gold whitespace-nowrap"
            >
              Refrigerators
            </Link>
            <Link
              to="/catalog?cat=Washing%20Machines"
              className="font-body text-[13px] text-white/90 hover:text-festival-gold whitespace-nowrap"
            >
              Washing Machines
            </Link>
            <Link
              to="/catalog?cat=LED%20%26%20Smart%20TVs"
              className="font-body text-[13px] text-white/90 hover:text-festival-gold whitespace-nowrap"
            >
              Smart TVs
            </Link>
            <Link
              to="/catalog?cat=Fans"
              className="font-body text-[13px] text-white/90 hover:text-festival-gold whitespace-nowrap"
            >
              Fans
            </Link>
            <Link
              to="/catalog?cat=Air%20Coolers"
              className="font-body text-[13px] text-white/90 hover:text-festival-gold whitespace-nowrap"
            >
              Air Coolers
            </Link>
            <Link
              to="/catalog?cat=Gas%20Stoves%20%26%20Cooktops"
              className="font-body text-[13px] text-white/90 hover:text-festival-gold whitespace-nowrap"
            >
              Gas Stoves &amp; Chimneys
            </Link>
            <Link
              to="/orders"
              className="font-body text-[13px] text-white/90 hover:text-festival-gold whitespace-nowrap"
            >
              Track Orders
            </Link>
          </nav>

          <Link
            to="/catalog?deal=diwali"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] font-body text-[11px] font-bold uppercase shrink-0 transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              celebration
            </span>
            <span>Diwali Mega Offers</span>
          </Link>
        </div>
      </div>

      {/* Pincode Modal */}
      {showPinModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setShowPinModal(false)}
        >
          <div
            className="bg-white text-light-on-surface rounded-2xl shadow-2xl p-6 w-full max-w-sm flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg">Choose Delivery Location</h2>
              <button
                type="button"
                onClick={() => setShowPinModal(false)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Select your delivery pincode to unlock 24-hour shipping &amp; technician install slots.
            </p>
            <form onSubmit={handlePinSave} className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pinDraft}
                onChange={(e) => setPinDraft(e.target.value)}
                placeholder="e.g. 400001"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 font-mono text-mono-sm"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] font-body text-label-md shrink-0"
              >
                Apply
              </button>
            </form>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(PINCODE_CITIES).map(([pin, label]) => (
                <button
                  key={pin}
                  type="button"
                  onClick={() => {
                    setPincode(pin);
                    setShowPinModal(false);
                  }}
                  className="px-3 py-1 rounded-full bg-[#F3F4F6] hover:bg-amazon-yellow/30 text-[12px] font-medium text-[#0F1111]"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
