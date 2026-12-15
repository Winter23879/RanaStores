import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CATEGORIES,
  CATEGORY_IMAGES,
  CategoryName,
  FALLBACK_IMAGE,
  Product,
} from '../data/products';
import { CATEGORY_FILTERS } from '../data/categoryFilters';
import { getCategorySpecTemplate } from '../data/categorySpecs';
import { useStore } from '../context/StoreContext';

export const AdminDashboardPage: React.FC = () => {
  const {
    adminAuthed,
    loginAdmin,
    logoutAdmin,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetCatalog,
    orders,
    updateOrderStatus,
  } = useStore();

  const [adminEmail, setAdminEmail] = useState('admin@ranastores.in');
  const [adminPass, setAdminPass] = useState('admin123');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<'inventory' | 'add' | 'orders'>('inventory');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [catFilter, setCatFilter] = useState<'all' | CategoryName>('all');

  // Add/Edit Product Form State (with rich options & category-conditional filter attributes & brands)
  const [category, setCategory] = useState<CategoryName>('Air Conditioners');
  const availableBrands = useMemo(
    () =>
      Array.from(
        new Set(products.filter((p) => p.category === category).map((p) => p.brand))
      ).sort((a, b) => a.localeCompare(b)),
    [products, category]
  );

  const [name, setName] = useState('');
  const [brandSelection, setBrandSelection] = useState<string>(() => availableBrands[0] || '__custom__');
  const [customBrand, setCustomBrand] = useState('');
  const [sku, setSku] = useState('');
  const [stockCount, setStockCount] = useState('1');
  const [inStock, setInStock] = useState(true);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [seller, setSeller] = useState<'Rana Stores Direct' | 'Brand Authorized Store'>(
    'Brand Authorized Store'
  );
  const [origin, setOrigin] = useState<'India' | 'International'>('India');
  const [payOnDelivery, setPayOnDelivery] = useState(true);
  const [expressDelivery, setExpressDelivery] = useState(true);
  const [isFeatured, setIsFeatured] = useState(true);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [isDealOfTheDay, setIsDealOfTheDay] = useState(true);
  const [warranty, setWarranty] = useState('1 Year Comprehensive Brand Warranty');
  const [highlightsText, setHighlightsText] = useState('');
  const [selectedFilterLabels, setSelectedFilterLabels] = useState<string[]>([]);
  const [specValues, setSpecValues] = useState<Record<string, string>>({});
  const [openSpecSections, setOpenSpecSections] = useState<Record<string, boolean>>({
    'Additional details': true,
    'Item details': true,
  });
  const [formNotice, setFormNotice] = useState('');

  const handleImageFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const dataUrl = reader.result;
          setUploadedImages((prev) => (prev.includes(dataUrl) ? prev : [...prev, dataUrl]));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const removeUploadedImage = (idx: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const makePrimaryImage = (idx: number) => {
    setUploadedImages((prev) => {
      if (idx <= 0 || idx >= prev.length) return prev;
      const picked = prev[idx];
      return [picked, ...prev.filter((_, i) => i !== idx)];
    });
  };

  // Dynamic filter groups & spec sections ONLY for the currently selected category!
  const activeCategoryFilterGroups = CATEGORY_FILTERS[category] || [];
  const activeSpecTemplate = useMemo(() => getCategorySpecTemplate(category), [category]);

  const handleCategoryChange = (nextCat: CategoryName) => {
    setCategory(nextCat);
    setSelectedFilterLabels([]); // Clear attributes from previous category so only current category's filters apply
    setSpecValues({});
    const nextBrands = Array.from(
      new Set(products.filter((p) => p.category === nextCat).map((p) => p.brand))
    ).sort((a, b) => a.localeCompare(b));
    setBrandSelection(nextBrands[0] || '__custom__');
    setCustomBrand('');
  };

  const toggleFilterLabel = (label: string) => {
    setSelectedFilterLabels((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginAdmin(adminEmail, adminPass);
    if (!res.ok) setLoginError(res.error || 'Invalid credentials');
    else setLoginError('');
  };

  const resetFormFields = (nextCat: CategoryName = category) => {
    setEditingProductId(null);
    setName('');
    setCustomBrand('');
    setSku('');
    setStockCount('1');
    setInStock(true);
    setUploadedImages([]);
    setHighlightsText('');
    setSelectedFilterLabels([]);
    setSpecValues({});
    const nextBrands = Array.from(
      new Set(products.filter((p) => p.category === nextCat).map((p) => p.brand))
    ).sort((a, b) => a.localeCompare(b));
    setBrandSelection(nextBrands[0] || '__custom__');
  };

  const startEditProduct = (p: Product) => {
    setEditingProductId(p.id);
    setCategory(p.category);
    setName(p.title);
    const catBrands = Array.from(
      new Set(products.filter((item) => item.category === p.category).map((item) => item.brand))
    );
    if (catBrands.includes(p.brand)) {
      setBrandSelection(p.brand);
      setCustomBrand('');
    } else {
      setBrandSelection('__custom__');
      setCustomBrand(p.brand);
    }
    setSku(p.sku);
    setStockCount(String(p.stockCount));
    setInStock(p.inStock);
    setUploadedImages(Array.from(new Set([p.image, ...p.gallery.map((g) => g.src)])));
    setSeller(p.seller);
    setOrigin(p.origin);
    setPayOnDelivery(p.payOnDelivery);
    setExpressDelivery(p.expressDelivery);
    setIsFeatured(p.isFeatured);
    setIsBestSeller(p.isBestSeller);
    setIsDealOfTheDay(p.isDealOfTheDay);

    const template = getCategorySpecTemplate(p.category);
    const catFilterLabels = new Set(
      (CATEGORY_FILTERS[p.category] || []).flatMap((g) => g.options.map((o) => o.label))
    );
    setSelectedFilterLabels(p.highlights.filter((h) => catFilterLabels.has(h)));
    setHighlightsText(p.highlights.filter((h) => !catFilterLabels.has(h)).join('\n'));

    const restoredSpecs: Record<string, string> = {};
    if (p.specSections) {
      for (const sec of p.specSections) {
        const secTpl = template.find((t) => t.title === sec.title);
        if (!secTpl) continue;
        for (const row of sec.rows) {
          const fld = secTpl.fields.find((f) => f.label === row.label);
          if (fld) restoredSpecs[fld.key] = row.value;
        }
      }
    }
    setSpecValues(restoredSpecs);
    setFormNotice('');
    setActiveTab('add');
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedBrand =
      brandSelection === '__custom__' ? customBrand.trim() : brandSelection.trim();

    if (!name.trim() || !resolvedBrand) {
      setFormNotice('Please enter a product name and select a brand.');
      return;
    }

    const customHighlights = highlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const combinedHighlights = Array.from(
      new Set([...selectedFilterLabels, ...customHighlights])
    );

    const mainImg = uploadedImages[0] || CATEGORY_IMAGES[category] || FALLBACK_IMAGE;
    const fullGallery = uploadedImages.length > 0 ? uploadedImages : [mainImg];
    const paddedGallery =
      fullGallery.length >= 4
        ? fullGallery
        : [...fullGallery, ...Array(4 - fullGallery.length).fill(mainImg)];

    const existing = editingProductId
      ? products.find((item) => item.id === editingProductId)
      : undefined;
    const id = existing ? existing.id : `adm-${Date.now()}`;
    const cleanSku = sku.trim() || existing?.sku || `RS-${Math.floor(10000 + Math.random() * 89999)}`;
    const cleanStock = Math.max(0, Number(stockCount) || 0);
    const fullTitle = name.trim();

    const newProduct: Product = {
      id,
      sku: cleanSku,
      slug:
        existing?.slug ||
        `${id}-${name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')}`,
      title: fullTitle,
      brand: resolvedBrand,
      modelCode: cleanSku,
      category,
      categoryLabel: existing?.categoryLabel || category,
      image: mainImg,
      gallery: paddedGallery.map((src, i) => ({
        src,
        alt: `${name.trim()} view ${i + 1}`,
      })),
      price: 0,
      mrp: 0,
      discountPct: 0,
      rating: existing?.rating || 4.6,
      reviewCount: existing?.reviewCount || 1,
      reviewCountLabel: existing?.reviewCountLabel || '1',
      boughtLabel: `${cleanStock} unit${cleanStock > 1 ? 's' : ''} available in store`,
      dealBadgeText: isDealOfTheDay ? 'Featured Pick' : 'Available in Store',
      dealCountdownSeconds: undefined,
      couponHint: undefined,
      beeStars: combinedHighlights.some((h) => h.includes('5 Star') || h.includes('BLDC'))
        ? 5
        : 4,
      specBadge: combinedHighlights[0] || category,
      subtitle: combinedHighlights.slice(0, 2).join(' · ') || warranty,
      deliveryNote: expressDelivery
        ? 'Store pickup & doorstep delivery available'
        : 'Standard delivery in 2–3 days',
      expressDelivery,
      offers: [...(isDealOfTheDay ? (['diwali'] as const) : []), 'emi'],
      roomSize: 'medium',
      inStock,
      stockCount: cleanStock,
      isFeatured,
      isBestSeller,
      isDealOfTheDay,
      payOnDelivery,
      topBrand: true,
      seller,
      origin,
      arrivalDays: 30,
      specs: [
        { label: 'Brand & SKU', value: `${resolvedBrand} (${cleanSku})`, mono: true },
        { label: 'Category', value: category },
        { label: 'Available Stock', value: `${cleanStock} unit${cleanStock > 1 ? 's' : ''}` },
        { label: 'Warranty', value: warranty },
      ],
      specSections: activeSpecTemplate
        .map((sec) => {
          const userRows = sec.fields
            .map((f) => ({
              label: f.label,
              value: (specValues[f.key] || '').trim(),
            }))
            .filter((r) => r.value.length > 0);
          if (sec.title === 'Item details') {
            return {
              title: sec.title,
              rows: [
                { label: 'Brand Name', value: resolvedBrand },
                { label: 'Model Number', value: cleanSku },
                { label: 'Country of Origin', value: origin },
                { label: 'Warranty Description', value: warranty },
                ...userRows,
              ],
            };
          }
          return { title: sec.title, rows: userRows };
        })
        .filter((sec) => sec.rows.length > 0),
      highlights: combinedHighlights.length > 0 ? combinedHighlights : [warranty],
      aboutItems: (combinedHighlights.length > 0 ? combinedHighlights : [warranty]).map((h) => ({
        lead: h.split(' ').slice(0, 3).join(' ').toUpperCase(),
        text: `${h} — genuine ${resolvedBrand} (${cleanSku}) product.`,
      })),
      reviews: existing?.reviews || [
        {
          id: 'rev-init',
          author: 'Verified Launch Buyer',
          city: 'Mumbai',
          rating: 5,
          title: 'Just launched & verified',
          body: 'Brand new sealed product delivered with Rana Stores GST invoice.',
          date: '14 Dec 2026',
          tags: ['5star'],
        },
      ],
    };

    if (existing) {
      updateProduct(newProduct);
      setFormNotice('Product updated live on the storefront!');
    } else {
      addProduct(newProduct);
      setFormNotice('Product added live to the storefront catalog!');
    }
    resetFormFields(category);
    setActiveTab('inventory');
  };

  const filteredInventory = useMemo(() => {
    return products.filter((p) => {
      if (catFilter !== 'all' && p.category !== catFilter) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, catFilter, searchTerm]);

  const totalUnits = products.reduce((s, p) => s + p.stockCount, 0);

  if (!adminAuthed) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-xl bg-festival-gold text-[#0F1111] flex items-center justify-center font-headline font-bold text-[18px]">
                R
              </span>
              <div>
                <h1 className="font-headline text-[20px] font-bold text-[#0F1111]">
                  Rana Stores Admin
                </h1>
                <p className="text-[12px] text-gray-500">Inventory, Catalog &amp; Order Control</p>
              </div>
            </div>
            <Link to="/" className="text-[12px] text-[#007185] hover:underline">
              ← Storefront
            </Link>
          </div>

          <div className="rounded-xl bg-[#EEF3FA] p-3 text-[12px] text-[#002046]">
            Demo Admin Credentials: <strong>admin@ranastores.in</strong> /{' '}
            <strong>admin123</strong>
          </div>

          {loginError && (
            <div className="rounded-xl bg-deal-red/10 border border-deal-red/30 px-3 py-2 text-[12px] text-deal-red font-medium">
              {loginError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="flex flex-col gap-3.5 text-[13px]">
            <label className="flex flex-col gap-1">
              <span className="font-bold">Admin Email</span>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="rounded-xl border border-gray-300 px-3.5 py-2.5 focus:border-[#002046] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-bold">Password</span>
              <input
                type="password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                className="rounded-xl border border-gray-300 px-3.5 py-2.5 focus:border-[#002046] focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-semibold text-[14px] border border-[#FCD200] mt-1"
            >
              Sign in to Admin Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#0F1111]">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 bg-[#002046] text-white shadow-sm">
        <div className="max-w-[1440px] mx-auto px-page-margin py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-festival-gold text-[#0F1111] flex items-center justify-center font-headline font-bold">
              R
            </span>
            <div>
              <span className="font-headline text-[18px] font-bold">Rana Stores Admin</span>
              <span className="ml-2 px-2 py-0.5 rounded-full bg-white/15 text-[11px]">
                Live Storefront Sync
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/catalog"
              className="px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-[12px] font-semibold"
            >
              View Live Catalog →
            </Link>
            <button
              type="button"
              onClick={logoutAdmin}
              className="px-4 py-1.5 rounded-full bg-deal-red hover:opacity-90 text-white text-[12px] font-semibold"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-page-margin py-6 flex flex-col gap-6">
        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="text-[12px] text-gray-500">Total Live Products</div>
            <div className="font-headline text-[28px] font-bold mt-1">{products.length}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="text-[12px] text-gray-500">Categories</div>
            <div className="font-headline text-[28px] font-bold mt-1">{CATEGORIES.length}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="text-[12px] text-gray-500">Total Orders</div>
            <div className="font-headline text-[28px] font-bold mt-1">{orders.length}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="text-[12px] text-gray-500">Total Stock Units</div>
            <div className="font-headline text-[28px] font-bold text-success mt-1">
              {totalUnits}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('inventory')}
              className={`px-5 py-2 rounded-full text-[13px] font-semibold ${
                activeTab === 'inventory'
                  ? 'bg-[#002046] text-white'
                  : 'bg-white text-[#0F1111] hover:bg-gray-100'
              }`}
            >
              Product Inventory ({products.length})
            </button>
            <button
              type="button"
              onClick={() => {
                resetFormFields();
                setFormNotice('');
                setActiveTab('add');
              }}
              className={`px-5 py-2 rounded-full text-[13px] font-semibold ${
                activeTab === 'add'
                  ? 'bg-[#FFD814] text-[#0F1111]'
                  : 'bg-white text-[#0F1111] hover:bg-gray-100'
              }`}
            >
              {editingProductId ? 'Edit Product' : '+ Add New Product'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`px-5 py-2 rounded-full text-[13px] font-semibold ${
                activeTab === 'orders'
                  ? 'bg-[#002046] text-white'
                  : 'bg-white text-[#0F1111] hover:bg-gray-100'
              }`}
            >
              Orders ({orders.length})
            </button>
          </div>

          <button
            type="button"
            onClick={resetCatalog}
            className="text-[12px] text-gray-500 hover:text-deal-red underline"
          >
            Reset to Default Inventory
          </button>
        </div>

        {/* TAB 1: INVENTORY TABLE */}
        {activeTab === 'inventory' && (
          <section className="bg-white rounded-3xl shadow-sm p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by product name, brand, or SKU..."
                className="w-full sm:w-80 rounded-full border border-gray-300 px-4 py-2 text-[13px]"
              />
              <select
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value as 'all' | CategoryName)}
                className="rounded-full border border-gray-300 px-4 py-2 text-[13px] bg-white"
              >
                <option value="all">All Categories ({products.length})</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 text-[12px]">
                    <th className="py-3 pr-3">Product</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">Pricing</th>
                    <th className="py-3 px-3">Stock</th>
                    <th className="py-3 px-3">Tags</th>
                    <th className="py-3 pl-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredInventory.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAFAFA]">
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt=""
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                            className="w-12 h-12 rounded-lg object-cover bg-gray-100 shrink-0"
                          />
                          <div className="min-w-0 max-w-md">
                            <Link
                              to={`/product/${p.slug}`}
                              className="font-semibold text-[#0F1111] hover:text-[#007185] line-clamp-1"
                            >
                              {p.title}
                            </Link>
                            <div className="text-[11px] text-gray-500 font-mono">
                              {p.brand} · {p.sku}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">{p.category}</td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span className="text-[12px] font-medium text-[#007185]">
                          Price on Request
                        </span>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                            p.inStock
                              ? 'bg-success/10 text-success'
                              : 'bg-deal-red/10 text-deal-red'
                          }`}
                        >
                          {p.inStock ? `${p.stockCount} in stock` : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap text-[11px]">
                        <div className="flex gap-1">
                          {p.isDealOfTheDay && (
                            <span className="px-2 py-0.5 rounded bg-deal-red text-white font-bold">
                              Deal
                            </span>
                          )}
                          {p.isBestSeller && (
                            <span className="px-2 py-0.5 rounded bg-festival-gold text-[#0F1111] font-bold">
                              Best
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 pl-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => startEditProduct(p)}
                            className="px-3.5 py-1.5 rounded-full bg-[#EEF3FA] hover:bg-[#002046] text-[#002046] hover:text-white text-[12px] font-semibold transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProduct(p.id)}
                            className="px-3.5 py-1.5 rounded-full bg-deal-red/10 hover:bg-deal-red text-deal-red hover:text-white text-[12px] font-semibold transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 2: ADD PRODUCT WITH CATEGORY-CONDITIONAL FILTERS */}
        {activeTab === 'add' && (
          <section className="bg-white rounded-3xl shadow-sm p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100 mb-6">
              <div>
                <h2 className="font-headline text-[22px] font-bold">
                  {editingProductId ? 'Edit Existing Product' : 'Add New Product to Storefront'}
                </h2>
                <p className="text-[13px] text-gray-500">
                  Select a category first — only filter attributes relevant to that category will
                  appear below.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {editingProductId && (
                  <button
                    type="button"
                    onClick={() => {
                      resetFormFields();
                      setActiveTab('inventory');
                    }}
                    className="px-4 py-1.5 rounded-full border border-gray-300 bg-white hover:bg-gray-50 text-[12px] font-semibold"
                  >
                    Cancel Edit
                  </button>
                )}
                {formNotice && (
                  <span className="px-4 py-1.5 rounded-full bg-deal-red/10 text-deal-red text-[12px] font-semibold">
                    {formNotice}
                  </span>
                )}
              </div>
            </div>

            <form onSubmit={handleAddProduct} className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-[13px]">
              {/* Left 7 Cols: Core Details & Media */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1">
                    <span className="font-bold">Category *</span>
                    <select
                      value={category}
                      onChange={(e) => handleCategoryChange(e.target.value as CategoryName)}
                      className="rounded-xl border-2 border-[#002046] bg-[#F8F9FB] px-3 py-2 font-semibold"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="flex flex-col gap-1">
                    <span className="font-bold">Brand *</span>
                    <select
                      value={brandSelection}
                      onChange={(e) => setBrandSelection(e.target.value)}
                      className="rounded-xl border border-gray-300 bg-white px-3 py-2 font-medium"
                    >
                      {availableBrands.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                      <option value="__custom__">+ Add New Brand...</option>
                    </select>
                    {brandSelection === '__custom__' && (
                      <input
                        type="text"
                        required
                        value={customBrand}
                        onChange={(e) => setCustomBrand(e.target.value)}
                        placeholder="Enter new brand name"
                        className="mt-1.5 rounded-xl border border-gray-300 px-3 py-2 text-[12px]"
                      />
                    )}
                  </div>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-bold">Product Name (Spec-Rich Title) *</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dell Alienware 15 Gaming Laptop, AMD Ryzen R7, RTX 5050 8GB, 16GB/512GB SSD"
                    className="rounded-xl border border-gray-300 px-3 py-2"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="font-bold">SKU / Model</span>
                    <input
                      type="text"
                      value={sku}
                      onChange={(e) => setSku(e.target.value)}
                      placeholder="RS-101"
                      className="rounded-xl border border-gray-300 px-3 py-2 font-mono text-[12px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-bold">Stock Qty *</span>
                    <input
                      type="number"
                      min={0}
                      value={stockCount}
                      onChange={(e) => setStockCount(e.target.value)}
                      className="rounded-xl border border-gray-300 px-3 py-2 font-mono"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold">
                      Product Images ({uploadedImages.length} selected)
                    </span>
                    <span className="text-[11px] text-gray-500">
                      Click + to select images from your device (1st image is Main)
                    </span>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageFiles}
                    className="hidden"
                  />
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                    {uploadedImages.map((src, idx) => (
                      <div
                        key={idx}
                        className={`relative group aspect-square rounded-xl border bg-white p-1.5 flex items-center justify-center overflow-hidden ${
                          idx === 0 ? 'border-2 border-[#002046]' : 'border-gray-200'
                        }`}
                      >
                        <img
                          src={src}
                          alt={`Selected ${idx + 1}`}
                          className="max-h-full max-w-full object-contain"
                        />
                        {idx === 0 ? (
                          <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-[#002046] text-white text-[9px] font-bold">
                            MAIN
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => makePrimaryImage(idx)}
                            className="absolute bottom-1 left-1 opacity-0 group-hover:opacity-100 px-1.5 py-0.5 rounded bg-black/75 text-white text-[9px] font-semibold transition-opacity"
                          >
                            Set Main
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeUploadedImage(idx)}
                          aria-label={`Remove image ${idx + 1}`}
                          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 hover:bg-deal-red text-white text-[12px] flex items-center justify-center leading-none"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="aspect-square rounded-xl border-2 border-dashed border-gray-300 hover:border-[#002046] hover:bg-[#F8F9FB] flex flex-col items-center justify-center gap-1 text-gray-500 hover:text-[#002046] transition-colors cursor-pointer"
                    >
                      <span className="text-[28px] font-light leading-none">+</span>
                      <span className="text-[11px] font-semibold">Add Image</span>
                    </button>
                  </div>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-bold">Warranty</span>
                  <input
                    type="text"
                    value={warranty}
                    onChange={(e) => setWarranty(e.target.value)}
                    className="rounded-xl border border-gray-300 px-3 py-2 text-[12px]"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-bold">Additional Highlights (1 per line)</span>
                  <textarea
                    rows={3}
                    value={highlightsText}
                    onChange={(e) => setHighlightsText(e.target.value)}
                    placeholder="165Hz 300 nits Display&#10;Alienware Backlit Keyboard&#10;Win 11 + MSO'24"
                    className="rounded-xl border border-gray-300 px-3 py-2 text-[12px]"
                  />
                </label>
              </div>

              {/* Right 5 Cols: Category-Specific Filters + Merchandising Options */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                {/* ONLY shows filter attributes for the currently selected category! */}
                <div className="rounded-2xl bg-[#EEF3FA] p-5 flex flex-col gap-4 border border-[#D0E0F5]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">
                        Smart Category Filters
                      </span>
                      <h3 className="font-headline text-[16px] font-bold text-[#002046]">
                        {category} Attributes
                      </h3>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[11px] font-semibold text-[#002046]">
                      {selectedFilterLabels.length} selected
                    </span>
                  </div>

                  {activeCategoryFilterGroups.length === 0 ? (
                    <p className="text-[12px] text-gray-600">
                      No extra attribute filters required for this category.
                    </p>
                  ) : (
                    activeCategoryFilterGroups.map((grp) => (
                      <div key={grp.id} className="flex flex-col gap-1.5">
                        <span className="font-bold text-[12px] text-[#0F1111]">{grp.title}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {grp.options.map((opt) => {
                            const active = selectedFilterLabels.includes(opt.label);
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => toggleFilterLabel(opt.label)}
                                className={`px-3 py-1 rounded-full text-[12px] border transition-colors ${
                                  active
                                    ? 'bg-[#002046] text-white border-[#002046] font-semibold'
                                    : 'bg-white text-[#0F1111] border-gray-300 hover:border-[#007185]'
                                }`}
                              >
                                {active ? '✓ ' : ''}
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Merchandising, Fulfillment & Seller Options */}
                <div className="rounded-2xl bg-[#F8F9FB] p-5 flex flex-col gap-3">
                  <h3 className="font-headline text-[15px] font-bold">
                    Fulfillment &amp; Merchandising
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1">
                      <span className="text-[12px] font-bold">Seller</span>
                      <select
                        value={seller}
                        onChange={(e) =>
                          setSeller(
                            e.target.value as 'Rana Stores Direct' | 'Brand Authorized Store'
                          )
                        }
                        className="rounded-lg border border-gray-300 px-2.5 py-1.5 text-[12px] bg-white"
                      >
                        <option value="Brand Authorized Store">Brand Authorized Store</option>
                        <option value="Rana Stores Direct">Rana Stores Direct</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-[12px] font-bold">Country of Origin</span>
                      <select
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value as 'India' | 'International')}
                        className="rounded-lg border border-gray-300 px-2.5 py-1.5 text-[12px] bg-white"
                      >
                        <option value="India">India</option>
                        <option value="International">International</option>
                      </select>
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1 text-[12px]">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={inStock}
                        onChange={(e) => setInStock(e.target.checked)}
                      />
                      <span>In Stock</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={expressDelivery}
                        onChange={(e) => setExpressDelivery(e.target.checked)}
                      />
                      <span>24-Hr Express</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={payOnDelivery}
                        onChange={(e) => setPayOnDelivery(e.target.checked)}
                      />
                      <span>Pay on Delivery</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isDealOfTheDay}
                        onChange={(e) => setIsDealOfTheDay(e.target.checked)}
                      />
                      <span>Deal of the Day</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isBestSeller}
                        onChange={(e) => setIsBestSeller(e.target.checked)}
                      />
                      <span>Best Seller</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isFeatured}
                        onChange={(e) => setIsFeatured(e.target.checked)}
                      />
                      <span>Featured</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-semibold text-[14px] border border-[#FCD200] shadow-sm"
                >
                  {editingProductId ? 'Save Product Changes' : 'Publish Product to Store'}
                </button>
              </div>

              {/* Full-width Detailed Product Information Sections (Category-Conditional) */}
              <div className="lg:col-span-12 rounded-2xl border border-gray-200 bg-[#FAFBFD] p-5 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">
                      Product Information Sections ({category})
                    </span>
                    <h3 className="font-headline text-[16px] font-bold text-[#0F1111]">
                      Detailed Specifications (Shown as 2-Column Accordions on Product Page)
                    </h3>
                  </div>
                  <span className="text-[11px] text-gray-500">
                    Fill any fields — blank optional fields are omitted automatically
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                  {activeSpecTemplate.map((sec) => {
                    const isOpen = Boolean(openSpecSections[sec.title]);
                    const filledCount = sec.fields.filter(
                      (f) => (specValues[f.key] || '').trim().length > 0
                    ).length;
                    return (
                      <div
                        key={sec.title}
                        className="rounded-xl border border-gray-200 bg-white overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenSpecSections((prev) => ({
                              ...prev,
                              [sec.title]: !prev[sec.title],
                            }))
                          }
                          className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-[13px] text-[#0F1111]">
                              {sec.title}
                            </span>
                            {filledCount > 0 && (
                              <span className="px-2 py-0.5 rounded-full bg-[#EEF3FA] text-[#002046] text-[10px] font-bold">
                                {filledCount} filled
                              </span>
                            )}
                          </div>
                          <span className="material-symbols-outlined text-[18px] text-gray-600">
                            {isOpen ? 'expand_less' : 'expand_more'}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 pt-1 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {sec.fields.map((field) => (
                              <label key={field.key} className="flex flex-col gap-1">
                                <span className="text-[11px] font-semibold text-gray-600">
                                  {field.label}
                                </span>
                                <input
                                  type="text"
                                  value={specValues[field.key] || ''}
                                  onChange={(e) =>
                                    setSpecValues((prev) => ({
                                      ...prev,
                                      [field.key]: e.target.value,
                                    }))
                                  }
                                  placeholder={field.placeholder}
                                  className="rounded-lg border border-gray-300 px-2.5 py-1.5 text-[12px] focus:border-[#002046] focus:outline-none"
                                />
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </form>
          </section>
        )}

        {/* TAB 3: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <section className="bg-white rounded-3xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="font-headline text-[20px] font-bold">Customer Orders</h2>
            <div className="divide-y divide-gray-100">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="py-4 flex flex-wrap items-center justify-between gap-4 text-[13px]"
                >
                  <div>
                    <div className="font-mono font-bold text-[14px]">#{o.id}</div>
                    <div className="text-gray-500">
                      {o.date} · {o.items.length} item(s) · Store Quote ·{' '}
                      {o.paymentMethod}
                    </div>
                    <div className="text-[12px] text-gray-500">{o.address}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={o.status}
                      onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                      className="rounded-full border border-gray-300 px-3.5 py-1.5 text-[12px] font-semibold bg-[#F8F9FB]"
                    >
                      <option value="Confirmed · Express Dispatch">
                        Confirmed · Express Dispatch
                      </option>
                      <option value="Shipped">Shipped</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered & Installed">Delivered &amp; Installed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
