import { CategoryName, Product, ProductSpecSection } from './products';

export interface SpecFieldTemplate {
  key: string;
  label: string;
  placeholder: string;
}

export interface SpecSectionTemplate {
  title: string;
  fields: SpecFieldTemplate[];
}

const COMMON_ITEM_DETAILS: SpecSectionTemplate = {
  title: 'Item details',
  fields: [
    { key: 'modelName', label: 'Model Name', placeholder: 'e.g. Split Inverter Pro / 375L Frost-Free' },
    { key: 'modelYear', label: 'Model Year', placeholder: 'e.g. 2026' },
    { key: 'boxContents', label: 'Box Contents', placeholder: 'e.g. Main Unit, Warranty Card, User Manual' },
    { key: 'manufacturer', label: 'Manufacturer', placeholder: 'e.g. Brand India Pvt Ltd' },
    { key: 'unitCount', label: 'Unit Count', placeholder: 'e.g. 1.0 Count' },
    { key: 'itemTypeName', label: 'Item Type Name', placeholder: 'e.g. Split AC / Semi-Automatic Washer' },
    { key: 'partNumber', label: 'Manufacturer Part Number', placeholder: 'e.g. RS-2026-01' },
  ],
};

const COMMON_ADDITIONAL_BASE: SpecFieldTemplate[] = [
  { key: 'color', label: 'Color', placeholder: 'e.g. Midnight Grey / Imperial Steel' },
  { key: 'itemWeight', label: 'Item Weight', placeholder: 'e.g. 12.5 kg' },
  { key: 'dimensions', label: 'Item Dimensions L x W x H', placeholder: 'e.g. 45 x 55 x 85 cm' },
  { key: 'voltage', label: 'Voltage', placeholder: 'e.g. 230 Volts' },
  { key: 'specialFeatures', label: 'Other Special Features', placeholder: 'e.g. Energy Saver, Copper Coil' },
];

export const CATEGORY_SPEC_TEMPLATES: Record<CategoryName, SpecSectionTemplate[]> = {
  'Air Conditioners': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacity', label: 'Cooling Capacity', placeholder: 'e.g. 1.5 Ton (5050CC)' },
        { key: 'starRating', label: 'Energy Star Rating', placeholder: 'e.g. 3 Star / 5 Star BEE' },
        { key: 'condenser', label: 'Condenser Coil', placeholder: 'e.g. 100% Copper' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Cooling & Compressor',
      fields: [
        { key: 'compressor', label: 'Compressor Type', placeholder: 'e.g. Inverter / Fixed Speed' },
        { key: 'refrigerant', label: 'Refrigerant Gas', placeholder: 'e.g. R32 Eco-Friendly' },
      ],
    },
  ],
  'Refrigerators & Freezers': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacityL', label: 'Capacity', placeholder: 'e.g. 261 Litres' },
        { key: 'doorType', label: 'Configuration', placeholder: 'e.g. Double Door / Single Door / Deep Freezer' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Cooling & Storage',
      fields: [
        { key: 'compressor', label: 'Compressor', placeholder: 'e.g. Digital Inverter Compressor' },
        { key: 'shelves', label: 'Shelf Type', placeholder: 'e.g. Toughened Glass Shelves' },
      ],
    },
  ],
  'Washing Machines': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacityKg', label: 'Capacity', placeholder: 'e.g. 8.0 kg' },
        { key: 'loadType', label: 'Machine Type', placeholder: 'e.g. Semi Automatic / Top Load / Front Load' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Wash Performance',
      fields: [
        { key: 'spinSpeed', label: 'Maximum Rotational Speed', placeholder: 'e.g. 1400 RPM' },
        { key: 'programs', label: 'Wash Programs', placeholder: 'e.g. 15 Programs' },
      ],
    },
  ],
  'Air Coolers': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'tankCap', label: 'Tank Capacity', placeholder: 'e.g. 70 Litres' },
        { key: 'coolerType', label: 'Cooler Type', placeholder: 'e.g. Desert / Tower / Duct' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  Fans: [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'sweep', label: 'Sweep Size', placeholder: 'e.g. 1200 mm / 400 mm' },
        { key: 'motorType', label: 'Motor Type', placeholder: 'e.g. BLDC / High Speed Copper' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  'LED & Smart TVs': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'screenSize', label: 'Screen Size', placeholder: 'e.g. 43 Inches / 55 Inches' },
        { key: 'resolution', label: 'Resolution', placeholder: 'e.g. 4K Ultra HD / HD Ready' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  'Speakers & Soundbars': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'output', label: 'Audio Output Power', placeholder: 'e.g. 500W / Tower Speaker' },
        { key: 'connectivity', label: 'Connectivity', placeholder: 'e.g. Bluetooth, USB, AUX, HDMI' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  Chimneys: [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'suction', label: 'Suction Capacity', placeholder: 'e.g. 1400 m³/hr' },
        { key: 'width', label: 'Size / Width', placeholder: 'e.g. 60 cm / 90 cm' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  'Gas Stoves & Cooktops': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'burners', label: 'Number of Burners / Wattage', placeholder: 'e.g. 3 Burner Toughened Glass' },
        { key: 'ignition', label: 'Ignition Type', placeholder: 'e.g. Auto Ignition / Manual' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  'Microwaves & Air Fryers': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacityL', label: 'Capacity', placeholder: 'e.g. 28 Litres / 4.5 Litres' },
        { key: 'wattage', label: 'Wattage', placeholder: 'e.g. 1500W' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  'Mixers, Juicers & Blenders': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'wattage', label: 'Motor Wattage', placeholder: 'e.g. 750W / 900W' },
        { key: 'jars', label: 'Number of Jars', placeholder: 'e.g. 3 Stainless Steel Jars' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  'Kettles, Toasters & Kitchen': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacity', label: 'Capacity', placeholder: 'e.g. 1.8 Litres / 3 Litres' },
        { key: 'wattage', label: 'Wattage', placeholder: 'e.g. 1250W' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  'Water Purifiers & Dispensers': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'purification', label: 'Purification Technology', placeholder: 'e.g. RO + UV + MF Alkaline' },
        { key: 'storageL', label: 'Storage Tank Capacity', placeholder: 'e.g. 8 Litres / 23 Litres' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  'Geysers & Room Heaters': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacityL', label: 'Tank Capacity / Fins', placeholder: 'e.g. 25 Litres / 11 Fins' },
        { key: 'wattage', label: 'Heating Power', placeholder: 'e.g. 2000W / 3000W' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  'Irons, Vacuums & Grooming': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'wattage', label: 'Power / Wattage', placeholder: 'e.g. 1350W / 800W' },
        { key: 'soleplate', label: 'Special Type', placeholder: 'e.g. Non-Stick Soleplate / Wet & Dry' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
  'Inverters, Stabilizers & Batteries': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacityVA', label: 'Capacity (VA / kVA / Ah)', placeholder: 'e.g. 1100VA / 4kVA' },
        { key: 'waveType', label: 'Output / Range', placeholder: 'e.g. Pure Sine Wave / 130V-300V' },
      ],
    },
    COMMON_ITEM_DETAILS,
  ],
};

export function getCategorySpecTemplate(category: CategoryName): SpecSectionTemplate[] {
  return CATEGORY_SPEC_TEMPLATES[category] || [
    { title: 'Additional details', fields: COMMON_ADDITIONAL_BASE },
    COMMON_ITEM_DETAILS,
  ];
}

export function buildDefaultSpecSections(product: Product): ProductSpecSection[] {
  if (product.specSections && product.specSections.length > 0) {
    return product.specSections;
  }

  const additionalRows = [
    { label: 'Sub-Category', value: product.categoryLabel },
    ...product.specs.map((s) => ({ label: s.label, value: s.value })),
    { label: 'Voltage', value: '230 Volts (AC 50Hz)' },
    { label: 'Availability', value: `${product.stockCount} unit${product.stockCount > 1 ? 's' : ''} in stock` },
    { label: 'Pricing', value: 'Contact Rana Stores for Store Quote' },
  ];

  const itemDetailRows = [
    { label: 'Brand Name', value: product.brand },
    { label: 'Model Name', value: product.title },
    { label: 'Country of Origin', value: product.origin },
    { label: 'Model Number', value: product.modelCode || product.sku },
    { label: 'Box Contents', value: 'Main Unit, Warranty Card, User Manual' },
    { label: 'Seller', value: product.seller },
    { label: 'Item Type Name', value: product.categoryLabel },
    { label: 'Warranty Description', value: '1 Year Comprehensive Brand Warranty' },
    { label: 'Store SKU', value: product.sku },
    { label: 'Customer Reviews', value: `${product.rating.toFixed(1)} out of 5 stars (${product.reviewCountLabel})` },
  ];

  const template = getCategorySpecTemplate(product.category);
  const extraSections: ProductSpecSection[] = template
    .filter((sec) => sec.title !== 'Additional details' && sec.title !== 'Item details')
    .map((sec, idx) => ({
      title: sec.title,
      rows: sec.fields.map((f, fIdx) => ({
        label: f.label,
        value:
          product.highlights[(idx + fIdx) % Math.max(1, product.highlights.length)] ||
          f.placeholder.replace(/^e\.g\.\s*/i, ''),
      })),
    }));

  return [
    { title: 'Additional details', rows: additionalRows },
    { title: 'Item details', rows: itemDetailRows },
    ...extraSections,
  ];
}
