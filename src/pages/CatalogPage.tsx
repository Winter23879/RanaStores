import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import {
  CATEGORIES,
  FALLBACK_IMAGE,
  Product,
  formatINR,
} from '../data/products';
import { resolveActiveFilterGroups } from '../data/categoryFilters';
import { useStore } from '../context/StoreContext';

const CATEGORY_PILLS = [
  { id: 'all', label: 'Browse more' },
  ...CATEGORIES.map((c) => ({ id: c, label: c })),
  { id: '5star', label: '5-Star Energy Savers' },
  { id: 'emi', label: 'No-Cost EMI Deals' },
  { id: 'under5k', label: 'Under ₹5,000' },
];

const CATEGORY_GROUPS: { groupId: string; groupLabel: string; children: string[] }[] = [
  {
    groupId: 'group-cooling',
    groupLabel: 'Cooling & Climate',
    children: ['Air Conditioners', 'Air Coolers', 'Table & Pedestal Fans'],
  },
  {
    groupId: 'group-appliances',
    groupLabel: 'Home & Kitchen Appliances',
    children: [
      'Refrigerators',
      'Washing Machines',
      'Kitchen Appliances',
      'Water Heaters (Geysers)',
      'Inverters & Stabilizers',
    ],
  },
  {
    groupId: 'group-tv-audio',
    groupLabel: 'TV, Audio & Gaming',
    children: [
      'Smart TVs',
      'Speakers & Soundbars',
      'Earbuds & Headphones',
      'Gaming & Peripherals',
    ],
  },
  {
    groupId: 'group-mobile-laptops',
    groupLabel: 'Mobiles, Laptops & Smart Home',
    children: ['Smartphones', 'Laptops & Tablets', 'Smartwatches', 'Smart Home & Security'],
  },
];

const POPULAR_IDEAS = [
  'Air Conditioners',
  'Smartphones',
  'Laptops & Tablets',
  'Smart TVs',
  'Kitchen Appliances',
  'Gaming & Peripherals',
];

const PRICE_MIN = 1000;
const PRICE_MAX = 135000;

const HISTOGRAM_HEIGHTS = [24, 58, 72, 64, 48, 38, 44, 56, 36, 28, 34, 22, 18, 16, 20];

function renderStars(rating: number) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.3 && rating - full < 0.8;
  const effectiveFull = rating - full >= 0.8 ? full + 1 : full;
  const stars = [];
  for (let i = 0; i < 5; i++) {
    if (i < effectiveFull) {
      stars.push('star');
    } else if (i === effectiveFull && hasHalf) {
      stars.push('star_half');
    } else {
      stars.push('star_outline');
    }
  }
  return stars;
}

export const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    products,
    getProductById,
    cart,
    totalSale,
    addToCart,
    updateQty,
    wishlist,
    toggleWishlist,
    compareIds,
    toggleCompare,
    setBuyNowItem,
  } = useStore();
  const pillsRef = useRef<HTMLDivElement>(null);

  const initialCat = searchParams.get('cat') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [activePill, setActivePill] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [showAllIdeas, setShowAllIdeas] = useState(false);
  const [showAllSellers, setShowAllSellers] = useState(false);

  const [expressOnly, setExpressOnly] = useState(false);
  const [freeInstallOnly, setFreeInstallOnly] = useState(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [minDiscount, setMinDiscount] = useState<number>(0);
  const [priceRange, setPriceRange] = useState<[number, number]>([PRICE_MIN, PRICE_MAX]);
  const [dealFilter, setDealFilter] = useState<'all' | 'diwali' | 'bestseller' | 'coupon' | 'emi'>('all');
  const [payOnDeliveryOnly, setPayOnDeliveryOnly] = useState(false);
  const [topBrandsOnly, setTopBrandsOnly] = useState(false);
  const [fiveStarOnly, setFiveStarOnly] = useState(false);
  const [selectedSellers, setSelectedSellers] = useState<string[]>([]);
  const [includeOutOfStock, setIncludeOutOfStock] = useState(false);
  const [arrivalWindow, setArrivalWindow] = useState<0 | 30 | 90>(0);
  const [selectedOrigins, setSelectedOrigins] = useState<string[]>([]);
  const [selectedAttrs, setSelectedAttrs] = useState<string[]>([]);

  const { contextLabel: attrContextLabel, groups: dynamicFilterGroups } = useMemo(
    () => resolveActiveFilterGroups(activePill, searchQuery),
    [activePill, searchQuery]
  );

  useEffect(() => {
    setSelectedAttrs([]);
  }, [activePill, searchQuery]);

  const [sortBy, setSortBy] = useState<
    'featured' | 'price-asc' | 'price-desc' | 'discount-desc' | 'rating-desc'
  >('featured');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [tickSeconds, setTickSeconds] = useState(0);

  const allBrandsSorted = useMemo(() => {
    const groupMatch = CATEGORY_GROUPS.find((g) => g.groupId === activePill);
    const q = searchQuery.trim().toLowerCase();
    const counts = new Map<string, number>();
    for (const p of products) {
      if (activePill === '5star' && p.beeStars !== 5) continue;
      else if (activePill === 'emi' && !p.offers.includes('emi')) continue;
      else if (activePill === 'under5k' && p.price > 5000) continue;
      else if (groupMatch && !groupMatch.children.includes(p.category)) continue;
      else if (
        activePill !== 'all' &&
        activePill !== '5star' &&
        activePill !== 'emi' &&
        activePill !== 'under5k' &&
        !groupMatch &&
        p.category !== activePill
      ) {
        continue;
      }

      if (q) {
        const hay = `${p.title} ${p.brand} ${p.sku} ${p.categoryLabel} ${p.subtitle}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }

      counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([brand]) => brand);
  }, [products, activePill, searchQuery]);

  useEffect(() => {
    const paramCat = searchParams.get('cat');
    const paramQ = searchParams.get('q') || '';
    const paramDeal = searchParams.get('deal');
    if (paramCat) setActivePill(paramCat);
    else setActivePill('all');
    if (paramDeal === 'diwali') setDealFilter('diwali');
    setSearchQuery(paramQ);
  }, [searchParams]);

  useEffect(() => {
    const timer = setInterval(() => setTickSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCountdown = (baseSeconds: number) => {
    const rem = Math.max(0, baseSeconds - tickSeconds);
    const h = String(Math.floor(rem / 3600)).padStart(2, '0');
    const m = String(Math.floor((rem % 3600) / 60)).padStart(2, '0');
    const s = String(rem % 60).padStart(2, '0');
    return `Ends in ${h}:${m}:${s}`;
  };

  const toggleArr = (
    arr: string[],
    val: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const clearAllFilters = () => {
    setActivePill('all');
    setSearchQuery('');
    setSelectedBrands([]);
    setExpressOnly(false);
    setFreeInstallOnly(false);
    setMinRating(0);
    setMinDiscount(0);
    setPriceRange([PRICE_MIN, PRICE_MAX]);
    setDealFilter('all');
    setPayOnDeliveryOnly(false);
    setTopBrandsOnly(false);
    setFiveStarOnly(false);
    setSelectedSellers([]);
    setIncludeOutOfStock(false);
    setArrivalWindow(0);
    setSelectedOrigins([]);
    setSelectedAttrs([]);
    setSortBy('featured');
    setSearchParams({});
  };

  const hasActiveFilter =
    activePill !== 'all' ||
    Boolean(searchQuery) ||
    selectedBrands.length > 0 ||
    expressOnly ||
    freeInstallOnly ||
    minRating > 0 ||
    minDiscount > 0 ||
    priceRange[0] > PRICE_MIN ||
    priceRange[1] < PRICE_MAX ||
    dealFilter !== 'all' ||
    payOnDeliveryOnly ||
    topBrandsOnly ||
    fiveStarOnly ||
    selectedSellers.length > 0 ||
    arrivalWindow > 0 ||
    selectedOrigins.length > 0 ||
    selectedAttrs.length > 0;

  const filteredProducts = useMemo(() => {
    const base = products.filter((p) => {
      const groupMatch = CATEGORY_GROUPS.find((g) => g.groupId === activePill);

      if (activePill === '5star') {
        if (p.beeStars !== 5) return false;
      } else if (activePill === 'emi') {
        if (!p.offers.includes('emi')) return false;
      } else if (activePill === 'under5k') {
        if (p.price > 5000) return false;
      } else if (groupMatch) {
        if (!groupMatch.children.includes(p.category)) return false;
      } else if (activePill !== 'all') {
        if (p.category !== activePill) return false;
      }

      if (expressOnly && !p.expressDelivery) return false;
      if (freeInstallOnly && !p.offers.includes('install')) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (minDiscount > 0 && p.discountPct < minDiscount) return false;
      if (p.price < priceRange[0]) return false;
      if (priceRange[1] < PRICE_MAX && p.price > priceRange[1]) return false;

      if (dealFilter === 'diwali' && !p.isDealOfTheDay && !p.offers.includes('diwali')) return false;
      if (dealFilter === 'bestseller' && !p.isBestSeller) return false;
      if (dealFilter === 'coupon' && !p.couponHint) return false;
      if (dealFilter === 'emi' && !p.offers.includes('emi')) return false;

      if (payOnDeliveryOnly && !p.payOnDelivery) return false;
      if (topBrandsOnly && !p.topBrand) return false;
      if (fiveStarOnly && p.beeStars !== 5) return false;
      if (selectedSellers.length > 0 && !selectedSellers.includes(p.seller)) return false;
      if (!includeOutOfStock && !p.inStock) return false;
      if (arrivalWindow > 0 && p.arrivalDays > arrivalWindow) return false;
      if (selectedOrigins.length > 0 && !selectedOrigins.includes(p.origin)) return false;

      if (selectedAttrs.length > 0 && dynamicFilterGroups.length > 0) {
        for (const grp of dynamicFilterGroups) {
          const activeInGroup = grp.options.filter((o) => selectedAttrs.includes(o.id));
          if (activeInGroup.length > 0 && !activeInGroup.some((o) => o.match(p))) {
            return false;
          }
        }
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${p.title} ${p.brand} ${p.sku} ${p.categoryLabel} ${p.subtitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...base];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'discount-desc') sorted.sort((a, b) => b.discountPct - a.discountPct);
    else if (sortBy === 'rating-desc') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [
    activePill,
    expressOnly,
    freeInstallOnly,
    selectedBrands,
    minRating,
    minDiscount,
    priceRange,
    dealFilter,
    payOnDeliveryOnly,
    topBrandsOnly,
    fiveStarOnly,
    selectedSellers,
    includeOutOfStock,
    arrivalWindow,
    selectedOrigins,
    selectedAttrs,
    dynamicFilterGroups,
    searchQuery,
    sortBy,
    products,
  ]);

  const handleQuickAdd = (product: Product) => {
    addToCart(product);
    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId((curr) => (curr === product.id ? null : curr)), 900);
  };

  const visibleIdeas = showAllIdeas ? POPULAR_IDEAS : POPULAR_IDEAS.slice(0, 4);
  const visibleBrands = showAllBrands ? allBrandsSorted : allBrandsSorted.slice(0, 7);

  const priceLeftPct = ((priceRange[0] - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const priceRightPct = ((priceRange[1] - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;

  const selectCategory = (catId: string) => {
    setActivePill(catId);
    setSelectedBrands([]);
    setSelectedAttrs([]);
    if (catId === 'all') {
      searchParams.delete('cat');
    } else {
      searchParams.set('cat', catId);
    }
    setSearchParams(searchParams);
  };

  const filterSidebarContent = (
    <div className="flex flex-col gap-4 text-[13px] text-[#0F1111] leading-[1.4]">
      {hasActiveFilter && (
        <div className="pb-2 border-b border-gray-200 flex items-center justify-between">
          <span className="font-bold text-[12px] text-[#0F1111]">Filters Active</span>
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-[12px] text-amazon-teal hover:text-[#C7511F] hover:underline font-medium"
          >
            Clear all
          </button>
        </div>
      )}

      {/* 1. Popular Shopping Ideas */}
      <div className="flex flex-col gap-1 pb-3 border-b border-gray-200">
        <span className="font-bold text-[13px] text-[#0F1111] mb-0.5">Popular Shopping Ideas</span>
        {visibleIdeas.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => selectCategory(cat)}
            className={`text-left text-[13px] hover:text-[#C7511F] ${
              activePill === cat ? 'font-bold text-amazon-teal' : 'text-[#0F1111]'
            }`}
          >
            {cat}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowAllIdeas((v) => !v)}
          className="inline-flex items-center gap-1 text-[12px] text-amazon-teal hover:text-[#C7511F] hover:underline w-fit mt-0.5"
        >
          <span className="material-symbols-outlined text-[15px]">
            {showAllIdeas ? 'expand_less' : 'expand_more'}
          </span>
          <span>{showAllIdeas ? 'See less' : 'See more'}</span>
        </button>
      </div>

      {/* 2. Category Hierarchy (All 16 Categories) */}
      <div className="flex flex-col gap-1 pb-3 border-b border-gray-200">
        <span className="font-bold text-[13px] text-[#0F1111] mb-0.5">Category</span>
        <button
          type="button"
          onClick={() => selectCategory('all')}
          className={`text-left text-[13px] hover:text-[#C7511F] ${
            activePill === 'all' ? 'font-bold text-amazon-teal' : ''
          }`}
        >
          All Categories ({products.length})
        </button>
        <div className="pl-2 flex flex-col gap-1.5 mt-0.5">
          {CATEGORY_GROUPS.map((grp) => (
            <div key={grp.groupId} className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => selectCategory(grp.groupId)}
                className={`text-left text-[12px] font-semibold hover:text-[#C7511F] ${
                  activePill === grp.groupId ? 'text-amazon-teal underline' : 'text-[#0F1111]'
                }`}
              >
                {grp.groupLabel}
              </button>
              <div className="pl-2.5 flex flex-col gap-0.5">
                {grp.children.map((catName) => (
                  <button
                    key={catName}
                    type="button"
                    onClick={() => selectCategory(catName)}
                    className={`text-left text-[12px] hover:text-[#C7511F] ${
                      activePill === catName ? 'font-bold text-amazon-teal' : 'text-[#333333]'
                    }`}
                  >
                    {catName}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Category / Search-Specific Filters */}
      {dynamicFilterGroups.length > 0 && (
        <div className="flex flex-col gap-3 pb-3 border-b border-gray-200">
          {attrContextLabel && (
            <span className="text-[11px] font-bold uppercase tracking-wider text-amazon-teal">
              {attrContextLabel} Filters
            </span>
          )}
          {dynamicFilterGroups.map((grp) => (
            <div key={grp.id} className="flex flex-col gap-1">
              <span className="font-bold text-[13px] text-[#0F1111]">{grp.title}</span>
              {grp.options.map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-center gap-2 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={selectedAttrs.includes(opt.id)}
                    onChange={() => toggleArr(selectedAttrs, opt.id, setSelectedAttrs)}
                    className="w-4 h-4 rounded-[2px] border-[#888C8C] text-amazon-teal cursor-pointer"
                  />
                  <span className="text-[12px] hover:text-[#C7511F]">{opt.label}</span>
                </label>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* 3. Delivery */}
      <div className="flex flex-col gap-1.5">
        <span className="font-bold text-[13px] text-[#0F1111]">Delivery</span>
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={expressOnly}
            onChange={(e) => setExpressOnly(e.target.checked)}
            className="w-4 h-4 rounded-[2px] border-[#888C8C] text-amazon-teal cursor-pointer"
          />
          <span className="text-[13px]">Rana Express (24-Hr)</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={freeInstallOnly}
            onChange={(e) => setFreeInstallOnly(e.target.checked)}
            className="w-4 h-4 rounded-[2px] border-[#888C8C] text-amazon-teal cursor-pointer"
          />
          <span className="text-[13px]">Free Installation</span>
        </label>
      </div>

      {/* 4. Customer Review */}
      <div className="flex flex-col gap-1">
        <span className="font-bold text-[13px] text-[#0F1111]">Customer Review</span>
        <button
          type="button"
          onClick={() => setMinRating((prev) => (prev === 4.5 ? 0 : 4.5))}
          className={`flex items-center gap-1 text-left w-fit ${
            minRating === 4.5 ? 'font-bold' : ''
          }`}
        >
          <span className="flex items-center text-[#DE7921]">
            {['star', 'star', 'star', 'star', 'star_outline'].map((ic, i) => (
              <span
                key={i}
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: ic === 'star' ? "'FILL' 1" : "'FILL' 0" }}
              >
                {ic}
              </span>
            ))}
          </span>
          <span className="text-[12px] text-[#0F1111] hover:text-[#C7511F]">&amp; Up</span>
        </button>
        {minRating > 0 && (
          <button
            type="button"
            onClick={() => setMinRating(0)}
            className="text-[11px] text-amazon-teal hover:underline text-left w-fit"
          >
            Clear review filter
          </button>
        )}
      </div>

      {/* 5. Brands */}
      <div className="flex flex-col gap-1.5">
        <span className="font-bold text-[13px] text-[#0F1111]">Brands</span>
        {visibleBrands.map((brand) => (
          <label key={brand} className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={selectedBrands.includes(brand)}
              onChange={() => toggleArr(selectedBrands, brand, setSelectedBrands)}
              className="w-4 h-4 rounded-[2px] border-[#888C8C] text-amazon-teal cursor-pointer"
            />
            <span className="text-[13px] hover:text-[#C7511F]">{brand}</span>
          </label>
        ))}
        <button
          type="button"
          onClick={() => setShowAllBrands((v) => !v)}
          className="inline-flex items-center gap-1 text-[12px] text-amazon-teal hover:text-[#C7511F] hover:underline w-fit"
        >
          <span className="material-symbols-outlined text-[15px]">
            {showAllBrands ? 'expand_less' : 'expand_more'}
          </span>
          <span>
            {showAllBrands ? 'See less' : `See more (${allBrandsSorted.length - 7})`}
          </span>
        </button>
      </div>

      {/* 6. Discount */}
      <div className="flex flex-col gap-1">
        <span className="font-bold text-[13px] text-[#0F1111]">Discount</span>
        {[10, 20, 25, 35, 50].map((pct) => (
          <button
            key={pct}
            type="button"
            onClick={() => setMinDiscount((prev) => (prev === pct ? 0 : pct))}
            className={`text-left text-[13px] hover:text-[#C7511F] w-fit ${
              minDiscount === pct ? 'font-bold text-amazon-teal' : 'text-[#0F1111]'
            }`}
          >
            {pct}% Off or more
          </button>
        ))}
      </div>

      {/* 7. Price */}
      <div className="flex flex-col gap-2">
        <span className="font-bold text-[13px] text-[#0F1111]">Price</span>
        <span className="font-bold text-[13px] text-[#0F1111] tabular-nums">
          {formatINR(priceRange[0])} – {formatINR(priceRange[1])}
          {priceRange[1] === PRICE_MAX ? '+' : ''}
        </span>

        <div className="pt-1">
          <div className="flex items-end justify-between gap-[3px] h-10 px-1 mb-[-4px]">
            {HISTOGRAM_HEIGHTS.map((h, idx) => {
              const pctPos = (idx / (HISTOGRAM_HEIGHTS.length - 1)) * 100;
              const inRange = pctPos >= priceLeftPct && pctPos <= priceRightPct;
              return (
                <div
                  key={idx}
                  className={`flex-1 rounded-t-full transition-colors ${
                    inRange ? 'bg-[#1D6FA5]' : 'bg-[#D5D9D9]'
                  }`}
                  style={{ height: `${h}%` }}
                />
              );
            })}
          </div>
          <div className="dual-range-track my-1">
            <div
              className="dual-range-fill"
              style={{ left: `${priceLeftPct}%`, width: `${priceRightPct - priceLeftPct}%` }}
            />
            <input
              type="range"
              aria-label="Minimum price"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={1000}
              value={priceRange[0]}
              onChange={(e) => {
                const val = Math.min(Number(e.target.value), priceRange[1] - 2000);
                setPriceRange([val, priceRange[1]]);
              }}
              className="dual-range-input"
            />
            <input
              type="range"
              aria-label="Maximum price"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={1000}
              value={priceRange[1]}
              onChange={(e) => {
                const val = Math.max(Number(e.target.value), priceRange[0] + 2000);
                setPriceRange([priceRange[0], val]);
              }}
              className="dual-range-input"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1 pt-1">
          {[
            { label: 'Up to ₹5,000', range: [PRICE_MIN, 5000] as [number, number] },
            { label: '₹5,000 - ₹15,000', range: [5000, 15000] as [number, number] },
            { label: '₹15,000 - ₹35,000', range: [15000, 35000] as [number, number] },
            { label: '₹35,000 - ₹70,000', range: [35000, 70000] as [number, number] },
            { label: 'Over ₹70,000', range: [70000, PRICE_MAX] as [number, number] },
          ].map((b) => {
            const active = priceRange[0] === b.range[0] && priceRange[1] === b.range[1];
            return (
              <button
                key={b.label}
                type="button"
                onClick={() => setPriceRange(active ? [PRICE_MIN, PRICE_MAX] : b.range)}
                className={`text-left text-[13px] hover:text-[#C7511F] w-fit ${
                  active ? 'font-bold text-amazon-teal' : ''
                }`}
              >
                {b.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 8. Deals & Discounts */}
      <div className="flex flex-col gap-1">
        <span className="font-bold text-[13px] text-[#0F1111]">Deals &amp; Discounts</span>
        {(
          [
            { id: 'all', label: 'All Discounts' },
            { id: 'diwali', label: 'Deal of the Day' },
            { id: 'bestseller', label: 'Best Sellers' },
            { id: 'coupon', label: 'Coupons (DIWALI10)' },
            { id: 'emi', label: 'No-Cost EMI' },
          ] as const
        ).map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setDealFilter(d.id)}
            className={`text-left text-[13px] hover:text-[#C7511F] w-fit ${
              dealFilter === d.id && d.id !== 'all' ? 'font-bold text-amazon-teal' : ''
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* 9. Pay On Delivery */}
      <div className="flex flex-col gap-1.5">
        <span className="font-bold text-[13px] text-[#0F1111]">Pay On Delivery</span>
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={payOnDeliveryOnly}
            onChange={(e) => setPayOnDeliveryOnly(e.target.checked)}
            className="w-4 h-4 rounded-[2px] border-[#888C8C] text-amazon-teal cursor-pointer"
          />
          <span className="text-[13px]">Eligible for Pay On Delivery</span>
        </label>
      </div>

      {/* 10. Electronics & Energy Rating */}
      <div className="flex flex-col gap-1.5">
        <span className="font-bold text-[13px] text-[#0F1111]">
          Electronics &amp; Top Brands
        </span>
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={fiveStarOnly}
            onChange={(e) => setFiveStarOnly(e.target.checked)}
            className="w-4 h-4 rounded-[2px] border-[#888C8C] text-amazon-teal cursor-pointer"
          />
          <span className="text-[13px]">5-Star BEE / BLDC</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={topBrandsOnly}
            onChange={(e) => setTopBrandsOnly(e.target.checked)}
            className="w-4 h-4 rounded-[2px] border-[#888C8C] text-amazon-teal cursor-pointer"
          />
          <span className="text-[13px]">Top Brands</span>
        </label>
      </div>

      {/* 11. Seller */}
      <div className="flex flex-col gap-1.5">
        <span className="font-bold text-[13px] text-[#0F1111]">Seller</span>
        {['Rana Stores Direct', 'Brand Authorized Store']
          .slice(0, showAllSellers ? 2 : 2)
          .map((seller) => (
            <label key={seller} className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={selectedSellers.includes(seller)}
                onChange={() => toggleArr(selectedSellers, seller, setSelectedSellers)}
                className="w-4 h-4 rounded-[2px] border-[#888C8C] text-amazon-teal cursor-pointer"
              />
              <span className="text-[13px]">{seller}</span>
            </label>
          ))}
        <button
          type="button"
          onClick={() => setShowAllSellers((v) => !v)}
          className="inline-flex items-center gap-1 text-[12px] text-amazon-teal hover:underline w-fit"
        >
          <span className="material-symbols-outlined text-[15px]">
            {showAllSellers ? 'expand_less' : 'expand_more'}
          </span>
          <span>{showAllSellers ? 'See less' : 'See more'}</span>
        </button>
      </div>

      {/* 12. Availability */}
      <div className="flex flex-col gap-1.5">
        <span className="font-bold text-[13px] text-[#0F1111]">Availability</span>
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={includeOutOfStock}
            onChange={(e) => setIncludeOutOfStock(e.target.checked)}
            className="w-4 h-4 rounded-[2px] border-[#888C8C] text-amazon-teal cursor-pointer"
          />
          <span className="text-[13px]">Include Out of Stock</span>
        </label>
      </div>

      {/* 13. New Arrivals */}
      <div className="flex flex-col gap-1">
        <span className="font-bold text-[13px] text-[#0F1111]">New Arrivals</span>
        <button
          type="button"
          onClick={() => setArrivalWindow((prev) => (prev === 30 ? 0 : 30))}
          className={`text-left text-[13px] hover:text-[#C7511F] w-fit ${
            arrivalWindow === 30 ? 'font-bold text-amazon-teal' : ''
          }`}
        >
          Last 30 days
        </button>
        <button
          type="button"
          onClick={() => setArrivalWindow((prev) => (prev === 90 ? 0 : 90))}
          className={`text-left text-[13px] hover:text-[#C7511F] w-fit ${
            arrivalWindow === 90 ? 'font-bold text-amazon-teal' : ''
          }`}
        >
          Last 90 days
        </button>
      </div>

      {/* 14. Country of Origin */}
      <div className="flex flex-col gap-1.5">
        <span className="font-bold text-[13px] text-[#0F1111]">Country of Origin</span>
        {['India', 'International'].map((origin) => (
          <label key={origin} className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={selectedOrigins.includes(origin)}
              onChange={() => toggleArr(selectedOrigins, origin, setSelectedOrigins)}
              className="w-4 h-4 rounded-[2px] border-[#888C8C] text-amazon-teal cursor-pointer"
            />
            <span className="text-[13px]">
              {origin === 'India' ? 'India' : 'Japan / South Korea / US'}
            </span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F1111]">
      <Header />

      {/* Sub-navigation bar */}
      <div className="w-full bg-[#FAFAFA] border-b border-[#E7E7E7]">
        <div className="max-w-[1440px] mx-auto px-page-margin py-1.5 flex items-center gap-5 overflow-x-auto no-scrollbar text-[12px] text-[#333333]">
          {(
            [
              { id: 'all', label: "Today's Deals" },
              { id: 'diwali', label: 'Deal of the Day' },
              { id: 'bestseller', label: 'Best Sellers' },
              { id: 'emi', label: 'No-Cost EMI' },
              { id: 'coupon', label: 'Coupons' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setDealFilter(item.id)}
              className={`whitespace-nowrap py-0.5 border-b-2 transition-colors ${
                dealFilter === item.id
                  ? 'border-[#007185] font-bold text-[#0F1111]'
                  : 'border-transparent hover:border-[#C7511F] hover:text-[#C7511F]'
              }`}
            >
              {item.label}
            </button>
          ))}
          {CATEGORIES.slice(0, 6).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => selectCategory(cat)}
              className="whitespace-nowrap hover:text-[#C7511F]"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-white">
        <div className="max-w-[1440px] mx-auto px-page-margin pt-4 pb-12">
          {/* Page Title & Sort */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <div className="flex items-baseline gap-3">
              <h1 className="font-headline text-[24px] font-bold text-[#0F1111]">
                Today&apos;s Big Deals
              </h1>
              <span className="text-[12px] text-[#565959]">
                ({filteredProducts.length} of {products.length} items)
              </span>
              {searchQuery && (
                <span className="text-[13px] text-[#565959]">
                  for &ldquo;<strong>{searchQuery}</strong>&rdquo;
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <select
                aria-label="Sort deals"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-full border border-[#D5D9D9] bg-[#F0F2F2] hover:bg-[#E3E6E6] px-3.5 py-1.5 text-[12px] font-medium text-[#0F1111] cursor-pointer focus:outline-none"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="discount-desc">Discount: High to Low</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Avg. Customer Review</option>
              </select>

              <button
                type="button"
                onClick={() => setShowMobileFilters((v) => !v)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#D5D9D9] text-[12px] font-semibold bg-white"
              >
                <span className="material-symbols-outlined text-[16px]">tune</span>
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Horizontal Category Pill Carousel */}
          <div className="flex items-center gap-2 mb-5">
            <button
              type="button"
              aria-label="Scroll categories left"
              onClick={() => pillsRef.current?.scrollBy({ left: -240, behavior: 'smooth' })}
              className="w-9 h-9 shrink-0 rounded-[8px] border border-[#D5D9D9] bg-white hover:bg-[#F7F7F7] flex items-center justify-center text-[#0F1111]"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>

            <div
              ref={pillsRef}
              className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-0.5"
            >
              {CATEGORY_PILLS.map((pill) => {
                const isActive = activePill === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => selectCategory(pill.id)}
                    className={`px-3.5 py-2 rounded-[8px] text-[13px] whitespace-nowrap transition-colors ${
                      isActive
                        ? 'border-2 border-[#002046] font-bold text-[#0F1111] bg-white'
                        : 'border border-[#D5D9D9] font-normal text-[#0F1111] bg-white hover:bg-[#F7F7F7]'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Scroll categories right"
              onClick={() => pillsRef.current?.scrollBy({ left: 240, behavior: 'smooth' })}
              className="w-9 h-9 shrink-0 rounded-[8px] border border-[#D5D9D9] bg-white hover:bg-[#F7F7F7] flex items-center justify-center text-[#0F1111]"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>

          {showMobileFilters && (
            <div className="lg:hidden mb-5 p-4 border border-[#D5D9D9] rounded-xl bg-[#FAFAFA]">
              {filterSidebarContent}
            </div>
          )}

          {/* 3-Region Body: Left Filter Rail + Center Dense Grid + Right Sticky Mini-Cart Rail */}
          <div className="flex items-start gap-5">
            <aside aria-label="Filters" className="hidden lg:block w-[224px] shrink-0 pr-3">
              {filterSidebarContent}
            </aside>

            {/* Center Product Grid */}
            <section aria-label="Deals product grid" className="flex-1 min-w-0">
              {filteredProducts.length === 0 ? (
                <div className="rounded-2xl p-10 flex flex-col items-center text-center gap-3 bg-[#F7F7F7]">
                  <span className="material-symbols-outlined text-[40px] text-[#565959]">
                    search_off
                  </span>
                  <h2 className="font-headline text-[18px] font-bold text-[#0F1111]">
                    No matching electronics deals found
                  </h2>
                  <p className="text-[13px] text-[#565959] max-w-md">
                    Try expanding your price or discount filter, or clear active selections.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-6 py-2.5 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111] text-[13px] font-semibold"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-3.5 gap-y-6">
                  {filteredProducts.map((product) => {
                    const isJustAdded = justAddedId === product.id;
                    const isWish = wishlist.includes(product.id);
                    const isComparing = compareIds.includes(product.id);

                    return (
                      <article key={product.id} className="flex flex-col group">
                        <div className="relative bg-[#F7F7F7] rounded-[6px] aspect-square flex items-center justify-center overflow-hidden">
                          <Link
                            to={`/product/${product.slug}`}
                            className="w-full h-full block"
                          >
                            <img
                              src={product.image}
                              alt={product.title}
                              onError={(e) => {
                                e.currentTarget.src = FALLBACK_IMAGE;
                              }}
                              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-150"
                            />
                          </Link>

                          <button
                            type="button"
                            onClick={() => toggleWishlist(product.id)}
                            aria-label="Save item"
                            className={`absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center transition-opacity ${
                              isWish ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                            }`}
                          >
                            <span
                              className={`material-symbols-outlined text-[16px] ${
                                isWish ? 'text-deal-red' : 'text-gray-500'
                              }`}
                              style={{ fontVariationSettings: isWish ? "'FILL' 1" : "'FILL' 0" }}
                            >
                              favorite
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleQuickAdd(product)}
                            aria-label={`Quick add ${product.title} to cart`}
                            title="Add to Cart"
                            className={`absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full shadow-sm flex items-center justify-center transition-colors ${
                              isJustAdded
                                ? 'bg-success text-white'
                                : 'bg-amazon-yellow hover:bg-amazon-yellow-hover text-[#0F1111]'
                            }`}
                          >
                            <span className="material-symbols-outlined text-[20px] font-bold">
                              {isJustAdded ? 'check' : 'add'}
                            </span>
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                          {product.discountPct > 0 && (
                            <span className="bg-deal-red text-white text-[11px] font-bold px-1.5 py-0.5 rounded-[2px] leading-tight">
                              {product.discountPct}% off
                            </span>
                          )}
                          <span className="text-deal-red text-[11px] font-bold leading-tight tabular-nums">
                            {product.dealCountdownSeconds
                              ? formatCountdown(product.dealCountdownSeconds)
                              : product.dealBadgeText}
                          </span>
                        </div>

                        <div className="flex items-baseline gap-1.5 mt-1 flex-wrap">
                          <span className="text-[18px] font-bold text-[#0F1111] tabular-nums leading-none">
                            {formatINR(product.price)}
                          </span>
                          {product.mrp > product.price && (
                            <span className="text-[11px] text-[#565959]">
                              M.R.P.:{' '}
                              <span className="line-through tabular-nums">
                                {formatINR(product.mrp)}
                              </span>
                            </span>
                          )}
                        </div>

                        <Link
                          to={`/product/${product.slug}`}
                          className="mt-1 text-[13px] leading-[1.35] text-[#0F1111] hover:text-[#C7511F] line-clamp-2"
                        >
                          {product.title}
                        </Link>

                        <div className="flex items-center gap-1 mt-1 text-[12px]">
                          <span className="font-semibold text-[#0F1111] tabular-nums">
                            {product.rating.toFixed(1)}
                          </span>
                          <span className="flex items-center text-[#DE7921]">
                            {renderStars(product.rating).map((ic, idx) => (
                              <span
                                key={idx}
                                className="material-symbols-outlined text-[14px]"
                                style={{
                                  fontVariationSettings:
                                    ic === 'star_outline' ? "'FILL' 0" : "'FILL' 1",
                                }}
                              >
                                {ic}
                              </span>
                            ))}
                          </span>
                          <span className="text-amazon-teal tabular-nums">
                            ({product.reviewCountLabel})
                          </span>
                        </div>

                        {product.variantHint && (
                          <span className="text-[11px] text-[#565959] mt-0.5">
                            {product.variantHint}
                          </span>
                        )}
                        {product.couponHint && (
                          <span className="text-[11px] text-[#0F1111] mt-0.5">
                            {product.couponHint}
                          </span>
                        )}
                        <div className="flex items-center justify-between gap-2 mt-0.5">
                          <button
                            type="button"
                            onClick={() => setSelectedBrands([product.brand])}
                            className="text-[12px] text-amazon-teal hover:text-[#C7511F] hover:underline text-left w-fit"
                          >
                            Shop {product.brand} deals
                          </button>
                          <label className="inline-flex items-center gap-1 text-[11px] text-[#565959] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={isComparing}
                              onChange={() => toggleCompare(product.id)}
                              className="w-3 h-3 rounded text-amazon-teal"
                            />
                            <span>Compare</span>
                          </label>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Right Sticky Mini-Cart Sidebar */}
            <aside
              aria-label="Quick cart"
              className="hidden md:flex flex-col w-[172px] shrink-0 border-l border-[#E7E7E7] pl-3 sticky top-[132px] max-h-[calc(100vh-146px)]"
            >
              <div className="flex flex-col items-center text-center pb-3 border-b border-[#E7E7E7]">
                <span className="text-[12px] text-[#0F1111]">Subtotal</span>
                <span className="text-[15px] font-bold text-[#B12704] tabular-nums">
                  {formatINR(totalSale)}
                </span>
                {cart.length > 0 && (
                  <Link
                    to="/checkout"
                    onClick={() => setBuyNowItem(null)}
                    className="mt-2 w-full py-1.5 px-3 rounded-full bg-amazon-yellow hover:bg-amazon-yellow-hover text-[12px] font-medium text-[#0F1111] text-center shadow-sm"
                  >
                    Proceed to Buy
                  </Link>
                )}
                <Link
                  to="/cart"
                  className="mt-1.5 w-full py-1.5 px-3 rounded-full border border-[#888C8C] bg-white hover:bg-[#F7F7F7] text-[12px] text-[#0F1111] text-center"
                >
                  Go to Cart
                </Link>
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-[#E7E7E7] mt-1 pr-0.5">
                {cart.length === 0 ? (
                  <p className="text-[12px] text-[#565959] text-center py-4">
                    Your cart is empty. Click <strong>+</strong> on any item.
                  </p>
                ) : (
                  cart.map((item) => {
                    const prod = getProductById(item.productId);
                    if (!prod) return null;
                    return (
                      <div key={item.key} className="py-2.5 flex flex-col items-center gap-1.5">
                        <Link
                          to={`/product/${prod.slug}`}
                          className="h-20 w-full flex items-center justify-center p-1"
                        >
                          <img
                            src={prod.image}
                            alt={prod.title}
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                            className="max-h-full max-w-full object-contain rounded"
                          />
                        </Link>
                        <span className="text-[13px] font-bold text-[#0F1111] tabular-nums">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                        <div className="w-[116px] h-7 rounded-full border-2 border-amazon-yellow bg-white flex items-center justify-between px-2">
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, -1)}
                            aria-label={item.quantity === 1 ? 'Remove item' : 'Decrease quantity'}
                            className="flex items-center justify-center text-[#0F1111] hover:text-[#B12704]"
                          >
                            <span className="material-symbols-outlined text-[15px]">
                              {item.quantity === 1 ? 'delete' : 'remove'}
                            </span>
                          </button>
                          <span className="text-[13px] font-bold text-[#0F1111] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="flex items-center justify-center text-[#0F1111] hover:text-amazon-teal"
                          >
                            <span className="material-symbols-outlined text-[15px]">add</span>
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
