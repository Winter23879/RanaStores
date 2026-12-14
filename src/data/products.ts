import {
  CATEGORIES,
  CATEGORY_IMAGES,
  CategoryName,
  FALLBACK_IMAGE,
  HERO_BANNERS,
  PRODUCT_IMAGES,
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
  'Atomberg',
  'Orient Electric',
  'IFB',
  'boAt',
  'Noise',
  'Sujata',
  'Prestige',
  'Symphony',
  'Racold',
  'Luminous',
  'V-Guard',
  'Microtek',
  'Qubo',
]);

const TOP_BRANDS = new Set([
  'LG',
  'Daikin',
  'Samsung',
  'Sony',
  'Apple',
  'OnePlus',
  'HP',
  'Lenovo',
  'Bosch',
  'Atomberg',
  'JBL',
  'Philips',
  'Voltas',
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

function enrichProduct(raw: RawProduct, idx: number): Product {
  const media = PRODUCT_IMAGES[raw.id];
  const mainImg = media?.main || CATEGORY_IMAGES[raw.category] || FALLBACK_IMAGE;
  const baseGallery =
    media?.gallery && media.gallery.length > 0 ? media.gallery : [mainImg];
  const catImg = CATEGORY_IMAGES[raw.category];
  const gallerySet = Array.from(
    new Set([
      ...baseGallery,
      ...(catImg ? [catImg] : []),
      mainImg,
    ])
  );
  // Ensure at least 4 thumbnail slots for the vertical gallery rail
  const galleryList =
    gallerySet.length >= 4
      ? gallerySet
      : [...gallerySet, ...Array(4 - gallerySet.length).fill(mainImg)];

  const isInstallCategory =
    raw.category === 'Air Conditioners' ||
    raw.category === 'Smart TVs' ||
    raw.category === 'Washing Machines' ||
    raw.category === 'Water Heaters (Geysers)';

  const offers: ('diwali' | 'emi' | 'exchange' | 'install')[] = [];
  if (raw.discountPercent >= 15 || raw.isDealOfTheDay) offers.push('diwali');
  if (raw.price >= 5000) offers.push('emi');
  if (
    raw.category === 'Air Conditioners' ||
    raw.category === 'Refrigerators' ||
    raw.category === 'Washing Machines' ||
    raw.category === 'Smartphones' ||
    raw.category === 'Smart TVs'
  ) {
    offers.push('exchange');
  }
  if (isInstallCategory) offers.push('install');

  const beeStars: 3 | 4 | 5 =
    raw.name.includes('5 Star') || raw.name.includes('BLDC') || raw.rating >= 4.7
      ? 5
      : raw.name.includes('3 Star') || raw.rating < 4.4
        ? 3
        : 4;

  const specBadge =
    raw.highlights[0]?.split(' ').slice(0, 3).join(' ') || raw.category;

  const variants: ProductVariant[] | undefined =
    raw.category === 'Air Conditioners'
      ? [
          {
            label: '1.0 Ton',
            price: Math.max(25990, raw.price - 7000),
            mrp: Math.max(41990, raw.mrp - 9000),
            emi: `${formatINR(Math.round(Math.max(25990, raw.price - 7000) / 12))}/month`,
          },
          {
            label: '1.5 Ton',
            price: raw.price,
            mrp: raw.mrp,
            emi: `${formatINR(Math.round(raw.price / 12))}/month`,
          },
          {
            label: '2.0 Ton',
            price: raw.price + 10000,
            mrp: raw.mrp + 14000,
            emi: `${formatINR(Math.round((raw.price + 10000) / 12))}/month`,
          },
        ]
      : undefined;

  const fullSpecTitle =
    raw.highlights.length > 0
      ? `${raw.name}, ${raw.highlights.join(', ')}, ${raw.sku}`
      : raw.name;

  return {
    id: raw.id,
    sku: raw.sku,
    slug: slugify(raw.id, raw.name),
    title: fullSpecTitle,
    brand: raw.brand,
    modelCode: raw.sku,
    category: raw.category,
    categoryLabel: raw.category,
    image: mainImg,
    gallery: galleryList.map((src, i) => ({
      src,
      alt: `${raw.name} view ${i + 1}`,
    })),
    price: raw.price,
    mrp: raw.mrp,
    discountPct: raw.discountPercent,
    rating: raw.rating,
    reviewCount: raw.reviewCount,
    reviewCountLabel: formatReviewCount(raw.reviewCount),
    boughtLabel: `${Math.max(2, Math.round(raw.reviewCount / 10))}0+ bought in past month`,
    dealBadgeText: raw.isDealOfTheDay
      ? 'Deal of the Day'
      : raw.discountPercent > 0
        ? 'Limited time deal'
        : 'Best Seller',
    dealCountdownSeconds: raw.isDealOfTheDay ? (4 + (idx % 4)) * 3600 + 28 * 60 : undefined,
    variantHint: variants ? '+3 capacities' : undefined,
    couponHint: raw.price >= 10000 ? 'Save ₹1,500 with DIWALI10' : undefined,
    beeStars,
    specBadge,
    subtitle: raw.highlights.slice(0, 2).join(' · '),
    deliveryNote: isInstallCategory
      ? 'Free delivery & installation by Tomorrow'
      : 'Free 24-hour delivery by Tomorrow',
    expressDelivery: raw.stockCount >= 10,
    offers,
    roomSize: raw.price >= 35000 ? 'large' : raw.price >= 12000 ? 'medium' : 'small',
    inStock: raw.inStock,
    stockCount: raw.stockCount,
    isFeatured: raw.isFeatured,
    isBestSeller: raw.isBestSeller,
    isDealOfTheDay: raw.isDealOfTheDay,
    payOnDelivery: raw.price <= 60000,
    topBrand: TOP_BRANDS.has(raw.brand),
    seller: raw.price >= 30000 ? 'Brand Authorized Store' : 'Rana Stores Direct',
    origin: INDIAN_BRANDS.has(raw.brand) ? 'India' : 'International',
    arrivalDays: raw.isFeatured || raw.isDealOfTheDay ? 30 : 90,
    variants,
    specs: [
      { label: 'Brand & SKU', value: `${raw.brand} (${raw.sku})`, mono: true },
      { label: 'Category', value: raw.category },
      { label: 'Key Feature', value: raw.highlights[0] || 'Genuine Brand Spec' },
      { label: 'Warranty', value: '1 Year Brand Comprehensive Warranty' },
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
