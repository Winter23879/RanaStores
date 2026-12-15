import {
  CATEGORIES,
  CATEGORY_IMAGES,
  CategoryName,
  FALLBACK_IMAGE,
  HERO_BANNERS,
  RAW_PRODUCTS,
  RawProduct,
} from './catalogRaw';

export { CATEGORIES, CATEGORY_IMAGES, FALLBACK_IMAGE, HERO_BANNERS };
export type { CategoryName };

export type ProductCategory = CategoryName;

export interface ProductVariant {
  label: string;
  price: number;
  mrp: number;
  emi: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  tags: ('5star' | 'install')[];
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductSpecSection {
  title: string;
  rows: ProductSpecRow[];
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  title: string;
  brand: string;
  modelCode: string;
  category: CategoryName;
  categoryLabel: string;
  image: string;
  gallery: { src: string; alt: string }[];
  price: number;
  mrp: number;
  discountPct: number;
  rating: number;
  reviewCount: number;
  reviewCountLabel: string;
  boughtLabel: string;
  dealBadgeText: string;
  dealCountdownSeconds?: number;
  variantHint?: string;
  couponHint?: string;
  beeStars: 3 | 4 | 5;
  specBadge: string;
  subtitle: string;
  deliveryNote: string;
  expressDelivery: boolean;
  offers: ('diwali' | 'emi' | 'exchange' | 'install')[];
  roomSize: 'small' | 'medium' | 'large';
  inStock: boolean;
  stockCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isDealOfTheDay: boolean;
  payOnDelivery: boolean;
  topBrand: boolean;
  seller: 'Rana Stores Direct' | 'Brand Authorized Store';
  origin: 'India' | 'International';
  arrivalDays: 30 | 90;
  variants?: ProductVariant[];
  specs: { label: string; value: string; mono?: boolean }[];
  specSections?: ProductSpecSection[];
  highlights: string[];
  aboutItems: { lead: string; text: string }[];
  reviews: ProductReview[];
}

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

function formatReviewCount(n: number): string {
  if (n >= 1000) {
    return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return String(n);
}

function slugify(id: string, name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${id}-${base}`;
}

const INDIAN_BRANDS = new Set([
  'Voltas',
  'Blue Star',
  'Lloyd',
  'Godrej',
  'Crompton',
  'Usha',
  'Bajaj',
  'Havells',
  'Orient',
  'IFB',
  'boAt',
  'Sujata',
  'Prestige',
  'Symphony',
  'V-Guard',
  'Microtek',
  'Kent',
  'Livpure',
  'Pureit',
  'Sunflame',
  'Eureka Forbes',
  'Kenstar',
  'Padmini',
  'Surya Flame',
  'Polar',
  'Sonata',
  'Yeti',
  'Ravi',
  'Agaro',
  'Inalsa',
]);

const TOP_BRANDS = new Set([
  'LG',
  'Daikin',
  'Samsung',
  'Whirlpool',
  'Haier',
  'Bosch',
  'Philips',
  'Voltas',
  'Hitachi',
  'O General',
  'IFB',
  'Crompton',
  'Orient',
  'Havells',
  'Bajaj',
  'Symphony',
  'Sujata',
  'Sunflame',
  'Kent',
  'Pureit',
  'AO Smith',
]);

const DEFAULT_REVIEWS: ProductReview[] = [
  {
    id: 'r1',
    author: 'Rohan Kulkarni',
    city: 'Pune',
    rating: 5,
    title: 'Fast delivery & genuine sealed unit',
    body: 'Ordered from Rana Stores during the festive sale. Packed securely, genuine GST invoice provided in the app, and works flawlessly right out of the box.',
    date: '12 Oct 2026',
    tags: ['5star', 'install'],
  },
  {
    id: 'r2',
    author: 'Sneha Nair',
    city: 'Bengaluru',
    rating: 5,
    title: 'Great value + instant HDFC cashback',
    body: 'Saved extra with the festive coupon and bank offer. Customer support quickly confirmed delivery slot and warranty registration.',
    date: '04 Oct 2026',
    tags: ['5star'],
  },
];

function enrichProduct(raw: RawProduct): Product {
  const mainImg = raw.image || CATEGORY_IMAGES[raw.category] || FALLBACK_IMAGE;
  const baseGallery =
    raw.gallery && raw.gallery.length > 0 ? raw.gallery : [mainImg];
  const catImg = CATEGORY_IMAGES[raw.category];
  const gallerySet = Array.from(
    new Set([
      ...baseGallery,
      ...(catImg ? [catImg] : []),
      mainImg,
    ])
  );
  const galleryList =
    gallerySet.length >= 4
      ? gallerySet
      : [...gallerySet, ...Array(4 - gallerySet.length).fill(mainImg)];

  const isInstallCategory =
    raw.category === 'Air Conditioners' ||
    raw.category === 'LED & Smart TVs' ||
    raw.category === 'Washing Machines' ||
    raw.category === 'Geysers & Room Heaters' ||
    raw.category === 'Chimneys' ||
    raw.category === 'Water Purifiers & Dispensers';

  const offers: ('diwali' | 'emi' | 'exchange' | 'install')[] = [];
  if (raw.isDealOfTheDay) offers.push('diwali');
  offers.push('emi');
  if (
    raw.category === 'Air Conditioners' ||
    raw.category === 'Refrigerators & Freezers' ||
    raw.category === 'Washing Machines' ||
    raw.category === 'LED & Smart TVs'
  ) {
    offers.push('exchange');
  }
  if (isInstallCategory) offers.push('install');

  const upper = raw.name.toUpperCase();
  const beeStars: 3 | 4 | 5 =
    upper.includes('5*') || upper.includes('5 STAR') || upper.includes('BLDC')
      ? 5
      : upper.includes('3*') || upper.includes('3 STAR')
        ? 3
        : 4;

  const specBadge = raw.pdfCategory;

  const fullSpecTitle = raw.name;

  return {
    id: raw.id,
    sku: raw.sku,
    slug: slugify(raw.id, raw.name),
    title: fullSpecTitle,
    brand: raw.brand,
    modelCode: raw.sku,
    category: raw.category,
    categoryLabel: raw.pdfCategory,
    image: mainImg,
    gallery: galleryList.map((src, i) => ({
      src,
      alt: `${raw.name} view ${i + 1}`,
    })),
    price: 0,
    mrp: 0,
    discountPct: 0,
    rating: raw.rating,
    reviewCount: raw.reviewCount,
    reviewCountLabel: formatReviewCount(raw.reviewCount),
    boughtLabel: `${raw.stockCount} unit${raw.stockCount > 1 ? 's' : ''} available in store`,
    dealBadgeText: raw.stockCount >= 5 ? 'In High Stock' : 'Available in Store',
    dealCountdownSeconds: undefined,
    variantHint: undefined,
    couponHint: undefined,
    beeStars,
    specBadge,
    subtitle: `${raw.pdfCategory} · ${raw.brand} · ${raw.stockCount} in stock`,
    deliveryNote: isInstallCategory
      ? 'Store pickup & doorstep installation available'
      : 'Ready for same-day store pickup or local delivery',
    expressDelivery: raw.stockCount >= 2,
    offers,
    roomSize: 'medium',
    inStock: raw.inStock,
    stockCount: raw.stockCount,
    isFeatured: raw.isFeatured,
    isBestSeller: raw.isBestSeller,
    isDealOfTheDay: raw.isDealOfTheDay,
    payOnDelivery: true,
    topBrand: TOP_BRANDS.has(raw.brand),
    seller: TOP_BRANDS.has(raw.brand) ? 'Brand Authorized Store' : 'Rana Stores Direct',
    origin: INDIAN_BRANDS.has(raw.brand) ? 'India' : 'International',
    arrivalDays: raw.isFeatured || raw.isDealOfTheDay ? 30 : 90,
    variants: undefined,
    specs: [
      { label: 'Brand & SKU', value: `${raw.brand} (${raw.sku})`, mono: true },
      { label: 'Store Category', value: raw.category },
      { label: 'Sub-Type', value: raw.pdfCategory },
      { label: 'Available Stock', value: `${raw.stockCount} unit${raw.stockCount > 1 ? 's' : ''}` },
    ],
    highlights: raw.highlights,
    aboutItems: raw.highlights.map((h) => ({
      lead: h.split(' ').slice(0, 3).join(' ').toUpperCase(),
      text: `${h} — genuine ${raw.brand} (${raw.sku}) unit backed by Rana Stores GST invoice & support.`,
    })),
    reviews: DEFAULT_REVIEWS,
  };
}

export const PRODUCTS: Product[] = RAW_PRODUCTS.map(enrichProduct);
