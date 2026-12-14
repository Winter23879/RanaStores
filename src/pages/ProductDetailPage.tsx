import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { FALLBACK_IMAGE, Product, formatINR } from '../data/products';
import { buildDefaultSpecSections } from '../data/categorySpecs';
import { useStore } from '../context/StoreContext';

const ASK_PROMPTS = [
  {
    q: 'Is installation included?',
    a: 'Yes! Standard doorstep delivery is free, and for ACs, TVs, Washing Machines, and Geysers, Rana Stores schedules a certified brand technician within 24 hours.',
  },
  {
    q: 'Does it support No-Cost EMI & GST?',
    a: 'Yes, No-Cost EMI (3–12 months) is available on major credit cards and Bajaj Finserv, and you can claim 18% GST Input Tax Credit at checkout.',
  },
  {
    q: 'What is the warranty & return policy?',
    a: '100% genuine brand warranty plus Rana Stores 10-day service center replacement guarantee on manufacturing defects.',
  },
];

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    products,
    trackProductView,
    addToCart,
    pincode,
    setPincode,
    setBuyNowItem,
    wishlist,
    toggleWishlist,
    compareIds,
    toggleCompare,
  } = useStore();

  const product =
    products.find((p) => p.slug === slug || p.id === slug) || products[0];

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomState, setZoomState] = useState<{ active: boolean; xPct: number; yPct: number }>({
    active: false,
    xPct: 50,
    yPct: 50,
  });
  const [showFullViewModal, setShowFullViewModal] = useState(false);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(
    product.variants && product.variants.length > 1 ? 1 : 0
  );
  const [quantity, setQuantity] = useState(1);
  const [exchangeApplied, setExchangeApplied] = useState(false);
  const [protectionPlan, setProtectionPlan] = useState<'none' | '1yr' | '2yr'>('none');
  const [pinDraft, setPinDraft] = useState(pincode);
  const [pinStatus, setPinStatus] = useState(
    `FREE delivery Tomorrow to ${pincode}`
  );
  const [showMoreAbout, setShowMoreAbout] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | '5star' | 'install'>('all');
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [askAnswer, setAskAnswer] = useState<string | null>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [openInfoSections, setOpenInfoSections] = useState<Record<string, boolean>>({
    'Additional details': true,
    'Item details': true,
  });
  const [lowerPriceNotice, setLowerPriceNotice] = useState(false);

  const productInfoSections = useMemo(
    () => buildDefaultSpecSections(product),
    [product]
  );

  // Frequently Bought Together state
  const fbtItems = useMemo(() => {
    const others = products.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [
      others.find((p) => p.category === 'Inverters & Stabilizers') || others[0],
      others.find((p) => p.category === 'Smart Home & Security') || others[1],
    ].filter((x): x is Product => Boolean(x));
  }, [products, product]);

  const [fbtSelected, setFbtSelected] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedVariantIdx(product.variants && product.variants.length > 1 ? 1 : 0);
    setQuantity(1);
    setExchangeApplied(false);
    setProtectionPlan('none');
    setShowMoreAbout(false);
    setAskAnswer(null);
    const initFbt: Record<string, boolean> = { [product.id]: true };
    fbtItems.forEach((item) => {
      initFbt[item.id] = true;
    });
    setFbtSelected(initFbt);
    setOpenInfoSections({ 'Additional details': true, 'Item details': true });
    setLowerPriceNotice(false);
    trackProductView(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product, fbtItems]);

  const activeImg = product.gallery[activeImgIdx]?.src || product.image;
  const activeVariant = product.variants?.[selectedVariantIdx];
  const basePrice = activeVariant?.price ?? product.price;
  const activeMrp = activeVariant?.mrp ?? product.mrp;
  const exchangeValue = exchangeApplied ? Math.min(5500, Math.round(basePrice * 0.14)) : 0;
  const protectionPrice = protectionPlan === '1yr' ? 1499 : protectionPlan === '2yr' ? 2499 : 0;
  const displayPrice = Math.max(999, basePrice - exchangeValue);
  const emiLabel =
    activeVariant?.emi ?? `${formatINR(Math.round(displayPrice / 12))}/month`;

  const isWish = wishlist.includes(product.id);
  const isComparing = compareIds.includes(product.id);

  const handlePincodeCheck = () => {
    const clean = pinDraft.trim();
    if (/^\d{6}$/.test(clean)) {
      setPincode(clean);
      setPinStatus(`FREE delivery Tomorrow to ${clean}`);
    } else {
      setPinStatus('Enter a valid 6-digit Indian pincode');
    }
  };

  const handleAddToCart = () => {
    addToCart(product, {
      variantLabel: activeVariant?.label,
      unitPrice: displayPrice + protectionPrice,
      unitMrp: activeMrp + protectionPrice,
      quantity,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1400);
  };

  const handleBuyNow = () => {
    setBuyNowItem({
      key: activeVariant ? `${product.id}__${activeVariant.label}` : product.id,
      productId: product.id,
      variantLabel: activeVariant?.label,
      unitPrice: displayPrice + protectionPrice,
      unitMrp: activeMrp + protectionPrice,
      quantity,
    });
    navigate('/checkout');
  };

  const handleAddFbtBundle = () => {
    if (fbtSelected[product.id]) {
      addToCart(product, {
        variantLabel: activeVariant?.label,
        unitPrice: displayPrice,
        unitMrp: activeMrp,
      });
    }
    fbtItems.forEach((item) => {
      if (fbtSelected[item.id]) {
        addToCart(item);
      }
    });
  };

  const fbtTotal =
    (fbtSelected[product.id] ? displayPrice : 0) +
    fbtItems.reduce((sum, item) => sum + (fbtSelected[item.id] ? item.price : 0), 0);
  const fbtCount =
    (fbtSelected[product.id] ? 1 : 0) +
    fbtItems.filter((item) => fbtSelected[item.id]).length;

  const relatedProducts = useMemo(
    () =>
      products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 5),
    [products, product]
  );

  const alsoViewedProducts = useMemo(
    () =>
      products.filter(
        (p) => p.id !== product.id && p.category !== product.category && p.isBestSeller
      ).slice(0, 5),
    [products, product]
  );

  const visibleReviews = product.reviews.filter(
    (rev) => reviewFilter === 'all' || rev.tags.includes(reviewFilter)
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F1111]">
      <Header />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-page-margin py-5 flex flex-col gap-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 font-body text-[12px] text-[#565959]"
        >
          <Link to="/" className="hover:text-[#C7511F] hover:underline">
            Home
          </Link>
          <span>›</span>
          <Link
            to={`/catalog?cat=${encodeURIComponent(product.category)}`}
            className="hover:text-[#C7511F] hover:underline"
          >
            {product.categoryLabel}
          </Link>
          <span>›</span>
          <span className="text-[#0F1111] line-clamp-1">{product.title}</span>
        </nav>

        {/* 3-COLUMN PRODUCT HERO (Left Vertical Gallery + Center Details + Right Buy Box) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT 5 COLS: Vertical Thumbnail Strip + Main Image + Ask Rana AI */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-4">
            <div className="flex gap-3 items-start">
              {/* Vertical Thumbnail Strip */}
              <div className="flex flex-col gap-2 shrink-0 w-[52px]">
                {product.gallery.map((g, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onMouseEnter={() => setActiveImgIdx(idx)}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`w-[50px] h-[50px] rounded-[8px] overflow-hidden bg-[#F7F7F7] p-0.5 transition-all ${
                      activeImgIdx === idx
                        ? 'ring-2 ring-[#007185] border border-white'
                        : 'border border-[#D5D9D9] hover:border-[#007185]'
                    }`}
                  >
                    <img
                      src={g.src}
                      alt={g.alt}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      className="w-full h-full object-cover rounded-[6px]"
                    />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setShowFullViewModal(true)}
                  className="w-[50px] h-[36px] rounded-[8px] border border-[#D5D9D9] bg-white hover:bg-[#F7F7F7] text-[11px] font-semibold text-[#565959] flex items-center justify-center"
                >
                  Full
                </button>
              </div>

              {/* Main Image Stage with Amazon-Style Hover Zoom */}
              <div
                className="flex-1 relative min-h-[380px] sm:min-h-[430px] flex items-center justify-center"
                onMouseEnter={() => setZoomState((z) => ({ ...z, active: true }))}
                onMouseLeave={() => setZoomState((z) => ({ ...z, active: false }))}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                  const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
                  setZoomState({ active: true, xPct, yPct });
                }}
              >
                <img
                  src={activeImg}
                  alt={product.title}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  onClick={() => setShowFullViewModal(true)}
                  className="w-full max-h-[420px] object-contain rounded-xl cursor-crosshair"
                />

                {/* Hover Lens Indicator */}
                {zoomState.active && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block pointer-events-none absolute w-36 h-36 border border-[#007185]/60 bg-[#007185]/15 rounded-sm -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${zoomState.xPct}%`, top: `${zoomState.yPct}%` }}
                  />
                )}

                {/* Floating Magnified Zoom Pane (Amazon-style right overlay) */}
                {zoomState.active && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block pointer-events-none absolute left-[calc(100%+18px)] top-0 z-30 w-[440px] h-[440px] bg-white border border-[#D5D9D9] rounded-xl shadow-2xl"
                    style={{
                      backgroundImage: `url("${activeImg}")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '260%',
                      backgroundPosition: `${zoomState.xPct}% ${zoomState.yPct}%`,
                    }}
                  />
                )}

                {/* Top-right Share & Wishlist circular icons */}
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(window.location.href);
                      setShareCopied(true);
                      setTimeout(() => setShareCopied(false), 1500);
                    }}
                    title="Share product link"
                    className="w-9 h-9 rounded-full bg-white/95 hover:bg-white shadow-sm border border-gray-200 flex items-center justify-center text-[#0F1111]"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {shareCopied ? 'check' : 'ios_share'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Save to wishlist"
                    className="w-9 h-9 rounded-full bg-white/95 hover:bg-white shadow-sm border border-gray-200 flex items-center justify-center"
                  >
                    <span
                      className={`material-symbols-outlined text-[19px] ${
                        isWish ? 'text-deal-red' : 'text-[#0F1111]'
                      }`}
                      style={{ fontVariationSettings: isWish ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      favorite
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowFullViewModal(true)}
              className="text-[12px] text-[#007185] hover:text-[#C7511F] hover:underline text-center"
            >
              Roll over image to zoom in · Click to see full view
            </button>

            {/* Ask Rana Assistant Quick Chips */}
            <div className="pt-2 border-t border-[#E7E7E7] flex flex-col gap-2">
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#0F1111]">
                <span className="material-symbols-outlined text-[16px] text-[#007185]">
                  auto_awesome
                </span>
                <span>Ask Rana Assistant</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ASK_PROMPTS.map((item) => (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => setAskAnswer(item.a)}
                    className="px-3 py-1.5 rounded-full bg-[#D8EAFF] hover:bg-[#BFE0FF] text-[#002046] text-[11px] font-medium transition-colors"
                  >
                    {item.q}
                  </button>
                ))}
              </div>
              {askAnswer && (
                <div className="rounded-xl bg-[#F0F7FF] border border-[#C7E0FF] p-3 text-[12px] text-[#0F1111]">
                  {askAnswer}
                </div>
              )}
            </div>
          </div>

          {/* CENTER 4 COLS: Full Title, Price, Offers, Variant, Specs, Highlights & About */}
          <div className="lg:col-span-4 flex flex-col gap-3.5">
            <div className="flex flex-col gap-1.5 pb-3 border-b border-[#E7E7E7]">
              <h1 className="font-headline text-[21px] md:text-[23px] font-medium text-[#0F1111] leading-[1.3]">
                {product.title}
              </h1>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link
                  to={`/catalog?q=${encodeURIComponent(product.brand)}`}
                  className="text-[13px] text-[#007185] hover:text-[#C7511F] hover:underline"
                >
                  Visit the {product.brand} Store
                </Link>
                <button
                  type="button"
                  onClick={() => toggleCompare(product.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                    isComparing
                      ? 'bg-[#002046] text-white border-[#002046]'
                      : 'bg-[#F7F7F7] hover:bg-[#E7E7E7] text-[#0F1111] border-[#D5D9D9]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">compare_arrows</span>
                  <span>{isComparing ? 'Added to Compare' : 'Compare'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                <a href="#reviews" className="inline-flex items-center gap-1 hover:text-[#C7511F]">
                  <span className="font-semibold tabular-nums">{product.rating.toFixed(1)}</span>
                  <span className="flex items-center text-[#DE7921]">
                    {['star', 'star', 'star', 'star', 'star_half'].map((ic, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-[15px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        {ic}
                      </span>
                    ))}
                  </span>
                  <span className="text-[#007185]">({product.reviewCountLabel})</span>
                </a>
                <span className="text-gray-300">|</span>
                <span className="px-2 py-0.5 rounded-[4px] bg-[#232F3E] text-white text-[11px] font-semibold">
                  Rana&apos;s <span className="text-[#FF9900]">Choice</span>
                </span>
              </div>
              <span className="text-[12px] text-[#565959]">{product.boughtLabel}</span>
            </div>

            {/* Price & EMI */}
            <div className="flex flex-col gap-1 pb-3 border-b border-[#E7E7E7]">
              <div className="flex items-baseline gap-2.5">
                {product.discountPct > 0 && (
                  <span className="text-[24px] font-light text-[#CC0C39] tabular-nums">
                    -{product.discountPct}%
                  </span>
                )}
                <span className="font-headline text-[28px] font-medium text-[#0F1111] tabular-nums">
                  {formatINR(displayPrice)}
                </span>
              </div>
              {activeMrp > displayPrice && (
                <div className="text-[12px] text-[#565959]">
                  M.R.P.:{' '}
                  <span className="line-through tabular-nums">{formatINR(activeMrp)}</span>
                </div>
              )}
              <div className="text-[13px] text-[#0F1111]">Inclusive of all taxes</div>
              <div className="text-[13px] text-[#0F1111]">
                <strong>EMI</strong> starts at{' '}
                <span className="font-mono font-semibold">{emiLabel}</span>. No Cost EMI available
              </div>
              <div className="text-[12px] text-[#007185]">
                Save up to 18% with GST input tax credit on Rana Business invoices.
              </div>
            </div>

            {/* 3-Card Offers Strip */}
            <div className="flex flex-col gap-2 pb-3 border-b border-[#E7E7E7]">
              <div className="flex items-center gap-1.5 text-[13px] font-bold">
                <span className="material-symbols-outlined text-[18px] text-[#CC0C39]">
                  percent
                </span>
                <span>Offers</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-[8px] border border-[#D5D9D9] p-2.5 shadow-2xs text-[11px]">
                  <div className="font-bold text-[#0F1111]">Bank Offer</div>
                  <p className="text-[#333333] mt-0.5 line-clamp-2">
                    Up to ₹3,000 off on HDFC &amp; ICICI Cards
                  </p>
                  <span className="text-[#007185] font-medium mt-1 inline-block">3 offers ›</span>
                </div>
                <div className="rounded-[8px] border border-[#D5D9D9] p-2.5 shadow-2xs text-[11px]">
                  <div className="font-bold text-[#0F1111]">Cashback</div>
                  <p className="text-[#333333] mt-0.5 line-clamp-2">
                    Flat ₹1,500 off with code DIWALI10
                  </p>
                  <span className="text-[#007185] font-medium mt-1 inline-block">2 offers ›</span>
                </div>
                <div className="rounded-[8px] border border-[#D5D9D9] p-2.5 shadow-2xs text-[11px]">
                  <div className="font-bold text-[#0F1111]">Partner Offers</div>
                  <p className="text-[#333333] mt-0.5 line-clamp-2">
                    Get GST invoice &amp; save up to 18%
                  </p>
                  <span className="text-[#007185] font-medium mt-1 inline-block">1 offer ›</span>
                </div>
              </div>
            </div>

            {/* Variants / Capacity Selector */}
            {product.variants && product.variants.length > 0 && (
              <div className="flex flex-col gap-2 pb-3 border-b border-[#E7E7E7]">
                <span className="text-[13px] text-[#565959]">
                  Capacity: <strong className="text-[#0F1111]">{activeVariant?.label}</strong>
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.label}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-3 py-2 rounded-[8px] text-left text-[12px] transition-all ${
                        selectedVariantIdx === idx
                          ? 'border-2 border-[#007185] bg-[#F0F8FA] font-bold'
                          : 'border border-[#D5D9D9] bg-white hover:bg-[#F7F7F7]'
                      }`}
                    >
                      <div>{v.label}</div>
                      <div className="font-mono text-[11px] text-[#565959]">
                        {formatINR(v.price)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Key Specifications */}
            <div className="pb-3 border-b border-[#E7E7E7]">
              <dl className="grid grid-cols-1 gap-1.5 text-[13px]">
                {product.specs.map((sp) => (
                  <div key={sp.label} className="grid grid-cols-12 gap-2">
                    <dt className="col-span-5 font-bold text-[#0F1111]">{sp.label}</dt>
                    <dd className="col-span-7 text-[#333333]">{sp.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Top Highlights */}
            <div className="flex flex-col gap-1.5 pb-3 border-b border-[#E7E7E7]">
              <h2 className="text-[15px] font-bold text-[#0F1111]">Top highlights</h2>
              <ul className="flex flex-col gap-1.5 text-[13px]">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[16px] text-success shrink-0 mt-0.5">
                      check_circle
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* About this item */}
            <div className="flex flex-col gap-1.5">
              <h2 className="text-[15px] font-bold text-[#0F1111]">About this item</h2>
              <ul className="flex flex-col gap-1.5 text-[13px] list-disc pl-4 text-[#0F1111]">
                {product.aboutItems
                  .slice(0, showMoreAbout ? product.aboutItems.length : 3)
                  .map((item) => (
                    <li key={item.lead}>
                      <strong>{item.lead}</strong> — {item.text}
                    </li>
                  ))}
              </ul>
              {product.aboutItems.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowMoreAbout((v) => !v)}
                  className="text-[12px] font-medium text-[#007185] hover:underline w-fit mt-0.5"
                >
                  {showMoreAbout ? 'See less' : '› See more product details'}
                </button>
              )}
            </div>
          </div>

          {/* RIGHT 3 COLS: Buy Box with Trust Icons ABOVE Add to Cart */}
          <aside className="lg:col-span-3 lg:sticky lg:top-28 border border-[#D5D9D9] rounded-[10px] p-4 bg-white flex flex-col gap-3 text-[13px]">
            <div className="font-headline text-[24px] font-medium text-[#0F1111] tabular-nums">
              {formatINR(displayPrice + protectionPrice)}
            </div>

            <div className="text-[13px] leading-snug">
              <span className="text-[#007185] font-medium">{pinStatus}</span>.{' '}
              <span className="text-[#565959]">Order within 14 hrs 56 mins.</span>
            </div>

            {/* Pincode quick update */}
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-[#565959]">
                location_on
              </span>
              <input
                type="text"
                value={pinDraft}
                maxLength={6}
                onChange={(e) => setPinDraft(e.target.value)}
                className="w-24 rounded-[6px] border border-[#D5D9D9] px-2 py-1 font-mono text-[12px]"
              />
              <button
                type="button"
                onClick={handlePincodeCheck}
                className="text-[12px] text-[#007185] hover:underline font-medium"
              >
                Update
              </button>
            </div>

            <div className="text-[16px] font-medium text-[#007600]">In stock</div>

            {/* 5-Item Trust Icon Strip Placed Cleanly ABOVE Add to Cart */}
            <div className="grid grid-cols-5 gap-1 py-2.5 border-y border-[#E7E7E7] text-center">
              {[
                { icon: 'autorenew', label: '10 Days Replace' },
                { icon: 'local_shipping', label: 'Free Delivery' },
                { icon: 'verified_user', label: '1 Yr Warranty' },
                { icon: 'payments', label: 'Pay on Delivery' },
                { icon: 'workspace_premium', label: 'Rana Assured' },
              ].map((t) => (
                <div key={t.label} className="flex flex-col items-center gap-1">
                  <span className="w-8 h-8 rounded-full bg-[#F0F7FF] flex items-center justify-center text-[#007185]">
                    <span className="material-symbols-outlined text-[16px]">{t.icon}</span>
                  </span>
                  <span className="text-[10px] leading-tight text-[#007185] font-medium">
                    {t.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Exchange Old Appliance */}
            <label className="flex items-start gap-2 rounded-[8px] bg-[#F7F7F7] p-2.5 cursor-pointer text-[12px]">
              <input
                type="checkbox"
                checked={exchangeApplied}
                onChange={(e) => setExchangeApplied(e.target.checked)}
                className="mt-0.5 rounded text-[#007185]"
              />
              <span>
                <strong>With Exchange:</strong> Save up to ₹5,500 on old appliance pickup
              </span>
            </label>

            {/* Quantity Dropdown */}
            <div className="flex items-center gap-2">
              <label htmlFor="detail-qty" className="text-[12px] font-medium">
                Quantity:
              </label>
              <select
                id="detail-qty"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="flex-1 rounded-[8px] border border-[#D5D9D9] bg-[#F0F2F2] px-2.5 py-1.5 text-[12px] font-medium cursor-pointer"
              >
                {[1, 2, 3, 4, 5].map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>

            {/* Add to Cart & Buy Now Pill Buttons */}
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full py-2.5 px-4 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium text-[13px] border border-[#FCD200] shadow-2xs transition-colors"
              >
                {addedFeedback ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full py-2.5 px-4 rounded-full bg-[#FFA41C] hover:bg-[#FA8900] text-[#0F1111] font-medium text-[13px] border border-[#FF8F00] shadow-2xs transition-colors"
              >
                Buy Now
              </button>
            </div>

            <div className="text-[11px] text-[#565959] space-y-1 pt-1">
              <div className="flex justify-between">
                <span>Ships from</span>
                <span className="text-[#0F1111]">Rana Stores</span>
              </div>
              <div className="flex justify-between">
                <span>Sold by</span>
                <span className="text-[#007185]">{product.seller}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment</span>
                <span className="text-[#007185]">Secure transaction</span>
              </div>
            </div>

            {/* Protection Plans */}
            <div className="pt-2.5 border-t border-[#E7E7E7] flex flex-col gap-1.5 text-[12px]">
              <span className="font-bold text-[#0F1111]">Add a Protection Plan:</span>
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={protectionPlan === '1yr'}
                  onChange={() =>
                    setProtectionPlan((p) => (p === '1yr' ? 'none' : '1yr'))
                  }
                  className="mt-0.5"
                />
                <span className="text-[#007185]">
                  1 Year Total Protection Plan for{' '}
                  <strong className="text-[#B12704]">₹1,499</strong>
                </span>
              </label>
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={protectionPlan === '2yr'}
                  onChange={() =>
                    setProtectionPlan((p) => (p === '2yr' ? 'none' : '2yr'))
                  }
                  className="mt-0.5"
                />
                <span className="text-[#007185]">
                  2 Year Extended Warranty Plan for{' '}
                  <strong className="text-[#B12704]">₹2,499</strong>
                </span>
              </label>
            </div>
          </aside>
        </section>

        {/* SECTION 2 (RIGHT UNDER OPENED PRODUCT): Frequently Bought Together */}
        {fbtItems.length > 0 && (
          <section className="pt-6 border-t border-[#E7E7E7] flex flex-col gap-4">
            <h2 className="font-headline text-[20px] font-bold text-[#0F1111]">
              Frequently bought together
            </h2>
            <div className="py-2 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-4">
                {[product, ...fbtItems].map((item, idx) => (
                  <React.Fragment key={item.id}>
                    {idx > 0 && (
                      <span className="text-[20px] font-bold text-[#565959]">+</span>
                    )}
                    <label className="flex flex-col items-center gap-2 p-2 w-44 cursor-pointer group">
                      <div className="w-full flex justify-between items-center">
                        <input
                          type="checkbox"
                          checked={Boolean(fbtSelected[item.id])}
                          onChange={() =>
                            setFbtSelected((prev) => ({
                              ...prev,
                              [item.id]: !prev[item.id],
                            }))
                          }
                          className="rounded text-[#007185]"
                        />
                        <span className="font-mono text-[12px] font-bold text-[#B12704]">
                          {formatINR(item.id === product.id ? displayPrice : item.price)}
                        </span>
                      </div>
                      <img
                        src={item.image}
                        alt={item.title}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="w-24 h-24 object-cover rounded-lg group-hover:scale-105 transition-transform"
                      />
                      <span className="text-[11px] text-[#0F1111] line-clamp-2 text-center">
                        {item.title}
                      </span>
                    </label>
                  </React.Fragment>
                ))}
              </div>

              <div className="flex flex-col items-center lg:items-start gap-2 shrink-0">
                <div className="text-[14px]">
                  Total price:{' '}
                  <strong className="text-[20px] text-[#B12704] tabular-nums">
                    {formatINR(fbtTotal)}
                  </strong>
                </div>
                <button
                  type="button"
                  disabled={fbtCount === 0}
                  onClick={handleAddFbtBundle}
                  className="px-6 py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] disabled:opacity-50 text-[#0F1111] text-[13px] font-medium border border-[#FCD200]"
                >
                  Add {fbtCount === 3 ? 'all 3' : fbtCount} to Cart
                </button>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 3: Related Items */}
        {relatedProducts.length > 0 && (
          <section className="pt-6 border-t border-[#E7E7E7] flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[20px] font-bold text-[#0F1111]">
                Products related to this item
              </h2>
              <Link
                to={`/catalog?cat=${encodeURIComponent(product.category)}`}
                className="text-[13px] text-[#007185] hover:underline"
              >
                See more in {product.categoryLabel} ›
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  className="flex flex-col justify-between gap-2 group"
                >
                  <Link to={`/product/${rel.slug}`} className="flex flex-col gap-2">
                    <div className="h-40 rounded-lg overflow-hidden">
                      <img
                        src={rel.image}
                        alt={rel.title}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <div className="text-[12px] text-[#0F1111] hover:text-[#C7511F] line-clamp-2 font-medium">
                      {rel.title}
                    </div>
                    <div className="text-[12px] text-[#DE7921] font-semibold">
                      ★ {rel.rating.toFixed(1)}{' '}
                      <span className="text-[#007185] font-normal">({rel.reviewCountLabel})</span>
                    </div>
                  </Link>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-headline text-[16px] font-bold text-[#B12704]">
                      {formatINR(rel.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(rel)}
                      className="px-3.5 py-1 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[11px] font-medium"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 4: Customers Also Viewed */}
        {alsoViewedProducts.length > 0 && (
          <section className="pt-6 border-t border-[#E7E7E7] flex flex-col gap-4">
            <h2 className="font-headline text-[20px] font-bold text-[#0F1111]">
              Customers who viewed this item also viewed
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
              {alsoViewedProducts.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.slug}`}
                  className="flex flex-col gap-2 group"
                >
                  <div className="h-40 rounded-lg overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  <div className="text-[12px] font-medium text-[#0F1111] hover:text-[#C7511F] line-clamp-2">
                    {item.title}
                  </div>
                  <div className="text-[12px] text-[#DE7921] font-semibold">
                    ★ {item.rating.toFixed(1)}{' '}
                    <span className="text-[#007185] font-normal">({item.reviewCountLabel})</span>
                  </div>
                  <div className="font-headline text-[16px] font-bold text-[#0F1111]">
                    {formatINR(item.price)}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 4.5: Amazon-Style 2-Column Product Information Accordions */}
        <section
          id="product-info"
          className="pt-6 border-t border-[#E7E7E7] flex flex-col gap-4"
        >
          <h2 className="font-headline text-[20px] font-bold text-[#0F1111]">
            {product.title.split(',')[0]} Information
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-0 items-start">
            {productInfoSections.map((section) => {
              const isOpen = Boolean(openInfoSections[section.title]);
              return (
                <div
                  key={section.title}
                  className="border-t border-[#E7E7E7]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenInfoSections((prev) => ({
                        ...prev,
                        [section.title]: !prev[section.title],
                      }))
                    }
                    className="w-full py-3.5 px-3 bg-[#F7F8F8] hover:bg-[#EFF1F3] flex items-center justify-between text-left transition-colors"
                  >
                    <span className="font-headline text-[15px] font-bold text-[#0F1111]">
                      {section.title}
                    </span>
                    <span className="material-symbols-outlined text-[20px] text-[#0F1111]">
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="divide-y divide-[#E7E7E7] border-t border-[#E7E7E7]">
                      {section.rows.map((row, rIdx) => (
                        <div
                          key={`${row.label}-${rIdx}`}
                          className="grid grid-cols-12 py-2.5 px-3 text-[13px] bg-white"
                        >
                          <div className="col-span-5 text-[#565959] pr-3">
                            {row.label}
                          </div>
                          <div className="col-span-7 text-[#0F1111] font-normal">
                            {row.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2 text-[12px] text-[#0F1111]">
            <div className="font-bold">Feedback</div>
            <button
              type="button"
              onClick={() => setLowerPriceNotice((v) => !v)}
              className="mt-0.5 text-[#0F1111] hover:underline inline-flex items-center gap-1"
            >
              <span>
                Would you like to{' '}
                <span className="text-[#007185]">tell us about a lower price?</span>
              </span>
              <span className="material-symbols-outlined text-[15px]">expand_more</span>
            </button>
            {lowerPriceNotice && (
              <div className="mt-2 p-3 rounded-lg bg-[#F7F8F8] border border-[#E7E7E7] text-[12px] text-[#565959]">
                Thank you! Price match reports for <strong>{product.sku}</strong> are reviewed by
                our pricing team within 24 hours.
              </div>
            )}
          </div>
        </section>

        {/* SECTION 5 (AT THE VERY BOTTOM): Customer Reviews & Ratings */}
        <section
          id="reviews"
          className="pt-6 border-t border-[#E7E7E7] flex flex-col gap-5 pb-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-[22px] font-bold text-[#0F1111]">
              Customer Reviews &amp; Ratings
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`px-4 py-1.5 rounded-full text-[12px] font-semibold ${
                  reviewFilter === 'all'
                    ? 'bg-light-primary text-white'
                    : 'bg-[#F5F6F8] text-[#0F1111]'
                }`}
              >
                All ({product.reviewCount.toLocaleString('en-IN')})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('5star')}
                className={`px-4 py-1.5 rounded-full text-[12px] font-semibold ${
                  reviewFilter === '5star'
                    ? 'bg-light-primary text-white'
                    : 'bg-[#F5F6F8] text-[#0F1111]'
                }`}
              >
                5 Star ({Math.round(product.reviewCount * 0.77).toLocaleString('en-IN')})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('install')}
                className={`px-4 py-1.5 rounded-full text-[12px] font-semibold ${
                  reviewFilter === 'install'
                    ? 'bg-light-primary text-white'
                    : 'bg-[#F5F6F8] text-[#0F1111]'
                }`}
              >
                Installation
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 bg-[#F8F9FB] rounded-2xl p-5 flex flex-col gap-4">
              <div className="flex items-center gap-4 pb-3 border-b border-gray-200">
                <span className="font-headline text-[42px] font-extrabold text-[#0F1111] tabular-nums">
                  {product.rating.toFixed(1)}
                </span>
                <div>
                  <div className="flex items-center gap-0.5 text-[#DE7921]">
                    {['star', 'star', 'star', 'star', 'star_half'].map((ic, idx) => (
                      <span
                        key={idx}
                        className="material-symbols-outlined text-[18px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        {ic}
                      </span>
                    ))}
                  </div>
                  <span className="text-[12px] text-gray-500">
                    {product.reviewCount.toLocaleString('en-IN')} Verified Buyers
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2 font-mono text-[12px]">
                {[
                  { label: '5 ★', pct: '77%', w: 'w-4/5', cls: 'bg-[#DE7921]' },
                  { label: '4 ★', pct: '16%', w: 'w-1/5', cls: 'bg-[#DE7921]' },
                  { label: '3 ★', pct: '5%', w: 'w-1/12', cls: 'bg-[#DE7921]' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <span className="w-10">{row.label}</span>
                    <div className="flex-1 h-3 bg-gray-200 rounded-[4px] overflow-hidden">
                      <div className={`h-full ${row.cls} ${row.w}`} />
                    </div>
                    <span className="w-10 text-right text-gray-500">{row.pct}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-3">
              {visibleReviews.map((rev) => (
                <article key={rev.id} className="bg-[#F8F9FB] rounded-2xl p-5 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-success text-white font-mono text-[11px] font-bold">
                        {rev.rating.toFixed(1)} ★
                      </span>
                      <span className="font-semibold text-[15px] text-[#0F1111]">{rev.title}</span>
                    </div>
                    <span className="text-[12px] text-gray-500">{rev.date}</span>
                  </div>
                  <p className="text-[14px] text-gray-700">{rev.body}</p>
                  <span className="text-[12px] text-gray-500">
                    {rev.author} · Verified Buyer, {rev.city}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Full View Lightbox Modal */}
      {showFullViewModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setShowFullViewModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-[14px] line-clamp-1">{product.title}</span>
              <button
                type="button"
                onClick={() => setShowFullViewModal(false)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="bg-[#F7F7F7] rounded-xl p-4 flex items-center justify-center h-[420px]">
              <img
                src={activeImg}
                alt={product.title}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="flex items-center justify-center gap-2">
              {product.gallery.map((g, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 ${
                    activeImgIdx === idx ? 'border-[#007185]' : 'border-transparent'
                  }`}
                >
                  <img src={g.src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};
