import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import {
  CATEGORIES,
  CATEGORY_IMAGES,
  FALLBACK_IMAGE,
  HERO_BANNERS,
  Product,
  formatINR,
} from '../data/products';
import { useStore } from '../context/StoreContext';

const BANNER_GRADIENTS = [
  'from-[#001836] via-[#002855] to-[#002855]/35',
  'from-[#002522] via-[#003D38] to-[#003D38]/35',
  'from-[#1F172A] via-[#2C1E4A] to-[#2C1E4A]/35',
];

const CATEGORY_TINTS = [
  'from-[#EAF2FF] to-[#F5F8FD]',
  'from-[#FFF5E5] to-[#FFFBF2]',
  'from-[#E9F7F4] to-[#F5FBFA]',
  'from-[#F2EFFB] to-[#F9F7FD]',
  'from-[#FDEEE9] to-[#FFF8F6]',
  'from-[#EEF5FB] to-[#F7FAFD]',
];

export const HomePage: React.FC = () => {
  const { products, addToCart, wishlist, toggleWishlist, compareIds, toggleCompare } = useStore();
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [secsLeft, setSecsLeft] = useState(4 * 3600 + 28 * 60 + 15);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [bestsellerTab, setBestsellerTab] = useState<'all' | 'cooling' | 'tech' | 'tv-audio' | 'kitchen'>('all');
  const dealsTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (heroPaused) return;
    const auto = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 5500);
    return () => clearInterval(auto);
  }, [heroPaused]);

  useEffect(() => {
    const t = setInterval(() => {
      setSecsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const hours = String(Math.floor(secsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secsLeft % 60).padStart(2, '0');

  const categoryCards = useMemo(() => {
    return CATEGORIES.map((cat, idx) => {
      const catProds = products.filter((p) => p.category === cat);
      const minPrice = catProds.length > 0 ? Math.min(...catProds.map((p) => p.price)) : 1999;
      return {
        label: cat,
        count: catProds.length,
        priceFrom: `From ${formatINR(minPrice)}`,
        image: CATEGORY_IMAGES[cat] || FALLBACK_IMAGE,
        to: `/catalog?cat=${encodeURIComponent(cat)}`,
        tint: CATEGORY_TINTS[idx % CATEGORY_TINTS.length],
      };
    });
  }, [products]);

  const flashDeals = useMemo(() => {
    const deals = products.filter((p) => p.isDealOfTheDay);
    return deals.length > 0 ? deals : products.slice(0, 8);
  }, [products]);

  const bestsellers = useMemo(() => {
    return products.filter((p) => {
      if (!p.isBestSeller) return false;
      if (bestsellerTab === 'all') return true;
      if (bestsellerTab === 'cooling') {
        return ['Air Conditioners', 'Refrigerators', 'Table & Pedestal Fans', 'Air Coolers'].includes(
          p.category
        );
      }
      if (bestsellerTab === 'tech') {
        return ['Smartphones', 'Laptops & Tablets', 'Smartwatches', 'Gaming & Peripherals'].includes(
          p.category
        );
      }
      if (bestsellerTab === 'tv-audio') {
        return ['Smart TVs', 'Speakers & Soundbars', 'Earbuds & Headphones'].includes(p.category);
      }
      return ['Kitchen Appliances', 'Washing Machines', 'Water Heaters (Geysers)', 'Inverters & Stabilizers', 'Smart Home & Security'].includes(
        p.category
      );
    }).slice(0, 8);
  }, [products, bestsellerTab]);

  const brandPartners = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.brand))).slice(0, 16);
  }, [products]);

  const handleQuickAdd = (product: Product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId((curr) => (curr === product.id ? null : curr)), 1200);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#0F1111]">
      <Header />

      <main className="flex-1 flex flex-col gap-12 pb-16">
        {/* Section 1: Full-Bleed Working Hero Carousel + Overlapping Offer Cards */}
        <section aria-label="Featured Festival Campaigns" className="w-full relative">
          <div
            className="relative w-full overflow-hidden bg-[#001836]"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${heroSlide * 100}%)` }}
            >
              {HERO_BANNERS.map((slide, idx) => (
                <div
                  key={slide.id}
                  className="w-full shrink-0 relative min-h-[460px] md:min-h-[520px] flex items-center"
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${
                      BANNER_GRADIENTS[idx % BANNER_GRADIENTS.length]
                    } opacity-95 md:opacity-90`}
                  />

                  <div className="relative z-10 max-w-[1440px] w-full mx-auto px-10 md:px-16 pb-16 pt-10">
                    <div className="max-w-xl flex flex-col gap-4 text-white">
                      <span className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-festival-gold font-body text-[12px] font-semibold uppercase tracking-wider">
                        <span className="w-2 h-2 rounded-full bg-festival-gold animate-pulse" />
                        Rana Stores · {slide.categoryLink}
                      </span>

                      {idx === 0 ? (
                        <h1 className="font-headline text-[34px] md:text-[50px] font-extrabold leading-[1.08] tracking-tight text-white">
                          {slide.title}
                        </h1>
                      ) : (
                        <h2 className="font-headline text-[34px] md:text-[50px] font-extrabold leading-[1.08] tracking-tight text-white">
                          {slide.title}
                        </h2>
                      )}

                      <p className="font-body text-[15px] md:text-[17px] text-white/85 leading-relaxed">
                        {slide.subtitle}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <Link
                          to={`/catalog?cat=${encodeURIComponent(slide.categoryLink)}`}
                          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] font-body text-[15px] font-semibold shadow-md transition-transform hover:-translate-y-0.5"
                        >
                          <span>{slide.ctaText}</span>
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            arrow_forward
                          </span>
                        </Link>
                        <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 font-mono text-[12px] text-white">
                          Code: DIWALI10 · Instant ₹1,500 Off
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setHeroSlide((s) => (s - 1 + HERO_BANNERS.length) % HERO_BANNERS.length)
              }
              aria-label="Previous slide"
              className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 text-white backdrop-blur-sm flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">chevron_left</span>
            </button>
            <button
              type="button"
              onClick={() => setHeroSlide((s) => (s + 1) % HERO_BANNERS.length)}
              aria-label="Next slide"
              className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 text-white backdrop-blur-sm flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">chevron_right</span>
            </button>

            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
              {HERO_BANNERS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setHeroSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    heroSlide === idx ? 'w-8 bg-amazon-yellow' : 'w-2.5 bg-white/50 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Overlapping 4-Card Quick Offer Strip */}
          <div className="max-w-[1440px] mx-auto px-page-margin -mt-12 relative z-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                to="/catalog?deal=diwali"
                className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5 flex items-center gap-4"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#EEF3FA] text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">account_balance</span>
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase text-amazon-teal">
                    HDFC &amp; ICICI Cards
                  </div>
                  <div className="font-headline text-[16px] font-bold text-[#0F1111]">
                    10% Instant Discount
                  </div>
                  <div className="text-[12px] text-gray-500 truncate">
                    Up to ₹4,500 off + No-Cost EMI
                  </div>
                </div>
              </Link>

              <Link
                to="/catalog?cat=Air%20Conditioners"
                className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5 flex items-center gap-4"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#FFF3E0] text-light-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">autorenew</span>
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase text-light-secondary">
                    Exchange Bonus
                  </div>
                  <div className="font-headline text-[16px] font-bold text-[#0F1111]">
                    Up to ₹6,500 Off
                  </div>
                  <div className="text-[12px] text-gray-500 truncate">
                    Same-day old AC &amp; phone pickup
                  </div>
                </div>
              </Link>

              <Link
                to="/catalog?cat=Washing%20Machines"
                className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5 flex items-center gap-4"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#E8F5E9] text-success flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">build</span>
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase text-success">
                    Rana Assured
                  </div>
                  <div className="font-headline text-[16px] font-bold text-[#0F1111]">
                    Free Installation
                  </div>
                  <div className="text-[12px] text-gray-500 truncate">
                    ACs, TVs, Washers &amp; Geysers
                  </div>
                </div>
              </Link>

              <Link
                to="/catalog"
                className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5 flex items-center gap-4"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#FFF8DC] text-[#B45309] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">local_shipping</span>
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase text-[#B45309]">
                    Express Dispatch
                  </div>
                  <div className="font-headline text-[16px] font-bold text-[#0F1111]">
                    24-Hour Delivery
                  </div>
                  <div className="text-[12px] text-gray-500 truncate">
                    {products.length} products across {CATEGORIES.length} categories
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Section 2: All 16 Categories Showcase */}
        <section id="categories" className="max-w-[1440px] w-full mx-auto px-page-margin">
          <div className="flex items-end justify-between mb-5">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-wider text-amazon-teal">
                {CATEGORIES.length} Electronics &amp; Appliance Departments
              </span>
              <h2 className="font-headline text-[26px] md:text-[30px] font-bold text-[#0F1111]">
                Shop by Category
              </h2>
            </div>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white hover:bg-amazon-yellow text-[#0F1111] text-[13px] font-semibold shadow-sm transition-colors"
            >
              <span>View All Deals</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8 gap-3.5">
            {categoryCards.map((cat) => (
              <Link
                key={cat.label}
                to={cat.to}
                className={`group relative rounded-2xl bg-gradient-to-b ${cat.tint} p-3.5 flex flex-col justify-between min-h-[195px] shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 overflow-hidden`}
              >
                <div className="h-24 rounded-xl overflow-hidden bg-white/70 flex items-center justify-center">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <div className="mt-2.5 flex items-end justify-between gap-1.5">
                  <div className="min-w-0">
                    <h3 className="font-headline text-[13px] font-bold text-[#0F1111] leading-snug line-clamp-2">
                      {cat.label}
                    </h3>
                    <span className="text-[11px] font-semibold text-light-secondary">
                      {cat.priceFrom}
                    </span>
                  </div>
                  <span className="w-6 h-6 rounded-full bg-white group-hover:bg-amazon-yellow text-[#0F1111] flex items-center justify-center shadow-sm transition-colors shrink-0">
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 3: Deal of the Day Carousel */}
        <section id="flash-deals" className="max-w-[1440px] w-full mx-auto px-page-margin">
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-headline text-[24px] md:text-[28px] font-bold text-[#0F1111]">
                  Deals of the Day
                </h2>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-deal-red text-white">
                  <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                    timer
                  </span>
                  <span className="font-mono text-[12px] font-semibold tabular-nums">
                    Ends in {hours}h : {mins}m : {secs}s
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to="/catalog"
                  className="px-4 py-2 rounded-full text-[13px] font-semibold text-amazon-teal hover:bg-[#F3F4F6] mr-1"
                >
                  See all {products.length} items →
                </Link>
                <button
                  type="button"
                  onClick={() => dealsTrackRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
                  aria-label="Scroll deals left"
                  className="w-9 h-9 rounded-full bg-[#F3F4F6] hover:bg-amazon-yellow text-[#0F1111] flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                </button>
                <button
                  type="button"
                  onClick={() => dealsTrackRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
                  aria-label="Scroll deals right"
                  className="w-9 h-9 rounded-full bg-[#F3F4F6] hover:bg-amazon-yellow text-[#0F1111] flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </button>
              </div>
            </div>

            <div
              ref={dealsTrackRef}
              className="grid grid-flow-col auto-cols-[250px] gap-5 overflow-x-auto pb-2 scroll-smooth no-scrollbar"
            >
              {flashDeals.map((product) => {
                const isWish = wishlist.includes(product.id);
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col justify-between gap-3 rounded-2xl p-3 hover:bg-[#FAFAFA] transition-colors"
                  >
                    <div>
                      <div className="relative bg-[#F5F6F8] rounded-2xl h-44 flex items-center justify-center overflow-hidden">
                        <Link to={`/product/${product.slug}`} className="w-full h-full block">
                          <img
                            src={product.image}
                            alt={product.title}
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label="Toggle wishlist"
                          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center"
                        >
                          <span
                            className={`material-symbols-outlined text-[18px] ${
                              isWish ? 'text-deal-red' : 'text-gray-400'
                            }`}
                            style={{ fontVariationSettings: isWish ? "'FILL' 1" : "'FILL' 0" }}
                          >
                            favorite
                          </span>
                        </button>
                        {product.discountPct > 0 && (
                          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-deal-red text-white text-[11px] font-bold">
                            {product.discountPct}% OFF
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-col gap-1">
                        <span className="text-[11px] font-semibold text-amazon-teal uppercase truncate">
                          {product.brand} · {product.category}
                        </span>
                        <Link
                          to={`/product/${product.slug}`}
                          className="font-body text-[14px] font-semibold text-[#0F1111] hover:text-[#C7511F] line-clamp-2 leading-snug"
                        >
                          {product.title}
                        </Link>
                        <div className="flex items-center gap-1 mt-0.5">
                          <span
                            className="material-symbols-outlined text-[15px] text-[#DE7921]"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            star
                          </span>
                          <span className="text-[12px] font-semibold tabular-nums">
                            {product.rating.toFixed(1)}
                          </span>
                          <span className="text-[12px] text-gray-500">
                            ({product.reviewCountLabel})
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2.5 pt-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-headline text-[19px] font-bold text-[#0F1111] tabular-nums">
                          {formatINR(product.price)}
                        </span>
                        {product.mrp > product.price && (
                          <span className="text-[12px] text-gray-500 line-through tabular-nums">
                            {formatINR(product.mrp)}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className="w-full py-2.5 px-4 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] font-body text-[13px] font-medium shadow-sm transition-colors"
                      >
                        {addedId === product.id ? '✓ Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Split Editorial Promotional Banners */}
        <section className="max-w-[1440px] w-full mx-auto px-page-margin">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-3xl bg-gradient-to-br from-[#FFB703] to-[#FB8500] text-[#0F1111] p-8 flex flex-col justify-between gap-5 shadow-sm">
              <div className="flex flex-col gap-2">
                <span className="px-3 py-1 rounded-full bg-black/10 w-fit text-[11px] font-bold uppercase tracking-wider">
                  Smartphones &amp; Laptops
                </span>
                <h2 className="font-headline text-[26px] font-extrabold leading-tight">
                  iPhone 16, Galaxy S24 Ultra &amp; MacBook Air M3
                </h2>
                <p className="text-[14px] text-[#1A1B1E]/90 max-w-md">
                  Up to ₹6,500 exchange bonus + 12-Month No-Cost EMI and same-day express dispatch.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/catalog?cat=Smartphones"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#002046] hover:bg-[#00316b] text-white text-[13px] font-semibold shadow-sm transition-colors"
                >
                  <span>Shop Smartphones</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
                <Link
                  to="/catalog?cat=Laptops%20%26%20Tablets"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#0F1111] text-[13px] font-semibold shadow-sm"
                >
                  <span>Shop Laptops</span>
                </Link>
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#002046] to-[#1B365D] text-white p-8 flex flex-col justify-between gap-5 shadow-sm">
              <div className="flex flex-col gap-2">
                <span className="px-3 py-1 rounded-full bg-white/15 w-fit text-[11px] font-bold uppercase tracking-wider text-festival-gold">
                  Gaming &amp; Home Upgrade
                </span>
                <h2 className="font-headline text-[26px] font-extrabold leading-tight">
                  PS5 Slim, 180Hz Monitors &amp; Smart Home Gear
                </h2>
                <p className="text-[14px] text-white/80 max-w-md">
                  Build your dream desk setup or smart home security suite with instant GST
                  invoices.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/catalog?cat=Gaming%20%26%20Peripherals"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] text-[13px] font-semibold shadow-sm transition-colors"
                >
                  <span>Explore Gaming</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
                <Link
                  to="/catalog?cat=Smart%20Home%20%26%20Security"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-[13px] font-semibold"
                >
                  <span>Smart Security</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Best Sellers Grid */}
        <section id="bestsellers" className="max-w-[1440px] w-full mx-auto px-page-margin">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-wider text-amazon-teal">
                Verified Buyer Favorites
              </span>
              <h2 className="font-headline text-[26px] md:text-[30px] font-bold text-[#0F1111]">
                Bestselling Electronics &amp; Appliances
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'cooling', label: 'ACs & Cooling' },
                  { id: 'tv-audio', label: 'TVs & Audio' },
                  { id: 'tech', label: 'Phones & Laptops' },
                  { id: 'kitchen', label: 'Home & Kitchen' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBestsellerTab(tab.id)}
                  className={`px-4 py-1.5 rounded-full font-body text-[13px] font-semibold transition-colors ${
                    bestsellerTab === tab.id
                      ? 'bg-light-primary text-white shadow-sm'
                      : 'bg-white text-[#0F1111] hover:bg-gray-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestsellers.map((product) => {
              const isWish = wishlist.includes(product.id);
              const isComparing = compareIds.includes(product.id);

              return (
                <article
                  key={product.id}
                  className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="relative bg-[#F5F6F8] rounded-xl h-48 flex items-center justify-center overflow-hidden">
                      <Link to={`/product/${product.slug}`} className="w-full h-full block">
                        <img
                          src={product.image}
                          alt={product.title}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label="Save item"
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center"
                      >
                        <span
                          className={`material-symbols-outlined text-[18px] ${
                            isWish ? 'text-deal-red' : 'text-gray-400'
                          }`}
                          style={{ fontVariationSettings: isWish ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          favorite
                        </span>
                      </button>
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-light-primary text-[11px] font-bold shadow-sm">
                        {product.category}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold uppercase text-amazon-teal">{product.brand}</span>
                        <label className="inline-flex items-center gap-1 cursor-pointer text-gray-500 hover:text-[#0F1111]">
                          <input
                            type="checkbox"
                            checked={isComparing}
                            onChange={() => toggleCompare(product.id)}
                            className="rounded text-amazon-teal"
                          />
                          <span>Compare</span>
                        </label>
                      </div>
                      <Link
                        to={`/product/${product.slug}`}
                        className="font-body text-[15px] font-semibold text-[#0F1111] hover:text-[#C7511F] line-clamp-2 leading-snug"
                      >
                        {product.title}
                      </Link>
                      <p className="text-[12px] text-gray-500 line-clamp-1">{product.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 pt-2 border-t border-gray-100">
                    <div className="flex items-baseline justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="font-headline text-[20px] font-bold text-[#0F1111] tabular-nums">
                          {formatINR(product.price)}
                        </span>
                        {product.mrp > product.price && (
                          <span className="text-[12px] text-gray-400 line-through tabular-nums">
                            {formatINR(product.mrp)}
                          </span>
                        )}
                      </div>
                      {product.discountPct > 0 && (
                        <span className="text-[11px] font-bold text-deal-red">
                          {product.discountPct}% off
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="w-full py-2.5 px-4 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] font-body text-[13px] font-medium shadow-sm transition-colors"
                    >
                      {addedId === product.id ? '✓ Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 6: Authorized Brand Partners */}
        <section className="max-w-[1440px] w-full mx-auto px-page-margin">
          <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[18px] font-bold text-[#0F1111]">
                Shop Authorized Brands
              </h2>
              <Link to="/catalog" className="text-[13px] font-semibold text-amazon-teal hover:underline">
                View all brands
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {brandPartners.map((brand) => (
                <Link
                  key={brand}
                  to={`/catalog?q=${encodeURIComponent(brand)}`}
                  className="px-5 py-2.5 rounded-full bg-[#F5F6F8] hover:bg-amazon-yellow text-[#0F1111] font-headline text-[13px] font-bold transition-colors"
                >
                  {brand}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Rana Stores Trust Strip */}
        <section id="trust" className="max-w-[1440px] w-full mx-auto px-page-margin">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: 'local_shipping',
                title: '24-Hour Express Delivery',
                desc: 'Direct from Rana Stores warehouse with live order tracking.',
              },
              {
                icon: 'build',
                title: 'Certified Installation',
                desc: 'Brand-trained technicians scheduled right after delivery.',
              },
              {
                icon: 'verified_user',
                title: '100% Genuine Brand Warranty',
                desc: 'Authorized dealer for Apple, Samsung, LG, Sony, Daikin & more.',
              },
              {
                icon: 'receipt_long',
                title: 'Instant GST Tax Invoice',
                desc: 'Claim business GST input credit & No-Cost EMI.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-3.5"
              >
                <span className="w-11 h-11 rounded-full bg-[#EEF3FA] text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
                </span>
                <div>
                  <h3 className="font-headline text-[15px] font-bold text-[#0F1111]">
                    {item.title}
                  </h3>
                  <p className="text-[12px] text-gray-500 mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
