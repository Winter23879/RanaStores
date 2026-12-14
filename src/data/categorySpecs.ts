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
    { key: 'modelName', label: 'Model Name', placeholder: 'e.g. Da15265 / Split Inverter Pro' },
    { key: 'modelYear', label: 'Model Year', placeholder: 'e.g. 2026' },
    { key: 'boxContents', label: 'Box Contents', placeholder: 'e.g. Main Unit, Remote, Warranty Card, Manual' },
    { key: 'manufacturer', label: 'Manufacturer', placeholder: 'e.g. Brand India Pvt Ltd' },
    { key: 'unitCount', label: 'Unit Count', placeholder: 'e.g. 1.0 Count' },
    { key: 'importerContact', label: 'Importer Contact Information', placeholder: 'e.g. Brand India Service Ltd' },
    { key: 'itemTypeName', label: 'Item Type Name', placeholder: 'e.g. Split AC / Gaming Laptop' },
    { key: 'partNumber', label: 'Manufacturer Part Number', placeholder: 'e.g. RS-2026-01' },
  ],
};

const COMMON_ADDITIONAL_BASE: SpecFieldTemplate[] = [
  { key: 'color', label: 'Color', placeholder: 'e.g. Matte Black / Arctic White' },
  { key: 'itemWeight', label: 'Item Weight', placeholder: 'e.g. 2 kg 250 g' },
  { key: 'dimensions', label: 'Item Dimensions L x W x Thickness', placeholder: 'e.g. 25L x 34.9W x 0.9Th cm' },
  { key: 'voltage', label: 'Voltage', placeholder: 'e.g. 240 Volts' },
  { key: 'specialFeatures', label: 'Other Special Features', placeholder: 'e.g. Energy Saver, Copper Condenser' },
];

export const CATEGORY_SPEC_TEMPLATES: Record<CategoryName, SpecSectionTemplate[]> = {
  'Laptops & Tablets': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'os', label: 'Operating System', placeholder: 'e.g. Windows 11 Home' },
        { key: 'graphicsDesc', label: 'Graphics Description', placeholder: 'e.g. GeForce RTX 5050 8 GB GDDR7' },
        { key: 'storageDesc', label: 'Hard Disk Description', placeholder: 'e.g. 512 GB NVMe SSD' },
        { key: 'formFactor', label: 'Form Factor', placeholder: 'e.g. Notebook / Gaming Laptop' },
        { key: 'specificUses', label: 'Specific Uses For Product', placeholder: 'e.g. Gaming, Creator, Business' },
        { key: 'webcam', label: 'Webcam Capability', placeholder: 'e.g. Yes (1080p FHD)' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Processor',
      fields: [
        { key: 'cpuBrand', label: 'Processor Brand', placeholder: 'e.g. AMD / Intel' },
        { key: 'cpuModel', label: 'Processor Type', placeholder: 'e.g. Ryzen R7 260 / Core i7 14th Gen' },
        { key: 'cpuSpeed', label: 'Processor Speed', placeholder: 'e.g. Up to 5.1 GHz' },
        { key: 'cpuCores', label: 'Processor Count', placeholder: 'e.g. 8 Cores' },
      ],
    },
    {
      title: 'Display',
      fields: [
        { key: 'screenSize', label: 'Standing Screen Display Size', placeholder: 'e.g. 15.3 Inches' },
        { key: 'resolution', label: 'Screen Resolution', placeholder: 'e.g. 1920 x 1200 WUXGA' },
        { key: 'refreshRate', label: 'Refresh Rate', placeholder: 'e.g. 165 Hz' },
        { key: 'brightness', label: 'Brightness', placeholder: 'e.g. 300 nits Anti-Glare' },
      ],
    },
    {
      title: 'Memory',
      fields: [
        { key: 'ramSize', label: 'RAM Size', placeholder: 'e.g. 16 GB' },
        { key: 'ramTech', label: 'Memory Technology', placeholder: 'e.g. DDR5' },
        { key: 'maxRam', label: 'Maximum Memory Supported', placeholder: 'e.g. 64 GB' },
        { key: 'ssdSize', label: 'Hard Drive Size', placeholder: 'e.g. 512 GB SSD' },
      ],
    },
    {
      title: 'Connectivity',
      fields: [
        { key: 'wireless', label: 'Wireless Type', placeholder: 'e.g. Wi-Fi 6E, Bluetooth 5.3' },
        { key: 'ethernet', label: 'Ethernet', placeholder: 'e.g. RJ-45 Gigabit LAN' },
      ],
    },
    {
      title: 'Battery',
      fields: [
        { key: 'batteryLife', label: 'Average Battery Life', placeholder: 'e.g. Up to 8 Hours' },
        { key: 'batteryWatt', label: 'Wattage / Adapter', placeholder: 'e.g. 180W Fast Charger' },
      ],
    },
    {
      title: 'Ports & Slots',
      fields: [
        { key: 'usbPorts', label: 'Number of USB Ports', placeholder: 'e.g. 2x USB-A 3.2, 2x USB-C' },
        { key: 'hdmiPorts', label: 'Video Output', placeholder: 'e.g. HDMI 2.1, DisplayPort' },
      ],
    },
    {
      title: 'Input Devices',
      fields: [
        { key: 'keyboard', label: 'Keyboard Description', placeholder: 'e.g. Backlit Chiclet Keyboard' },
        { key: 'biometric', label: 'Biometric Security Feature', placeholder: 'e.g. Fingerprint / IR Camera' },
      ],
    },
    {
      title: 'Audio',
      fields: [
        { key: 'speakers', label: 'Audio Details', placeholder: 'e.g. Dual Stereo Speakers with Dolby Atmos' },
        { key: 'audioJack', label: 'Audio Jack', placeholder: 'e.g. 3.5mm Combo Jack' },
      ],
    },
  ],
  'Air Conditioners': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacity', label: 'Cooling Capacity', placeholder: 'e.g. 1.5 Ton (5000W)' },
        { key: 'starRating', label: 'Energy Star Rating', placeholder: 'e.g. 5 Star BEE (2026)' },
        { key: 'iseer', label: 'ISEER Value', placeholder: 'e.g. 5.10' },
        { key: 'condenser', label: 'Condenser Coil', placeholder: 'e.g. 100% Copper with Anti-Corrosion Coating' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Cooling & Compressor',
      fields: [
        { key: 'compressor', label: 'Compressor Type', placeholder: 'e.g. Dual Rotary Inverter' },
        { key: 'convertible', label: 'Convertible Modes', placeholder: 'e.g. 5-in-1 Convertible' },
        { key: 'ambientTemp', label: 'Max Ambient Cooling', placeholder: 'e.g. Up to 54°C' },
        { key: 'refrigerant', label: 'Refrigerant Gas', placeholder: 'e.g. R32 Eco-Friendly' },
      ],
    },
    {
      title: 'Airflow & Filters',
      fields: [
        { key: 'noiseLevel', label: 'Indoor Noise Level', placeholder: 'e.g. 32 dB Silent Mode' },
        { key: 'filters', label: 'Air Purification', placeholder: 'e.g. PM 2.5 + Anti-Dust HD Filter' },
        { key: 'swing', label: 'Air Swing', placeholder: 'e.g. 4-Way Motorized Swing' },
      ],
    },
    {
      title: 'Energy & Power',
      fields: [
        { key: 'annualPower', label: 'Annual Power Consumption', placeholder: 'e.g. 745 kWh/year' },
        { key: 'stabilizerFree', label: 'Stabilizer Free Operation', placeholder: 'e.g. Yes (130V - 290V)' },
      ],
    },
    {
      title: 'Installation & Warranty',
      fields: [
        { key: 'compWarranty', label: 'Compressor Warranty', placeholder: 'e.g. 10 Years on Compressor' },
        { key: 'pcbWarranty', label: 'PCB Warranty', placeholder: 'e.g. 5 Years on PCB' },
      ],
    },
  ],
  Refrigerators: [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacityL', label: 'Capacity', placeholder: 'e.g. 256 Litres' },
        { key: 'doorType', label: 'Configuration', placeholder: 'e.g. Double Door Frost-Free' },
        { key: 'starRating', label: 'Energy Rating', placeholder: 'e.g. 3 Star BEE' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Cooling & Storage',
      fields: [
        { key: 'compressor', label: 'Compressor', placeholder: 'e.g. Digital Inverter Compressor' },
        { key: 'shelves', label: 'Shelf Type', placeholder: 'e.g. Toughened Glass Shelves' },
        { key: 'convertible', label: 'Convertible Freezer', placeholder: 'e.g. 5-in-1 Convertible' },
      ],
    },
    {
      title: 'Power & Warranty',
      fields: [
        { key: 'stabilizerFree', label: 'Stabilizer Free Operation', placeholder: 'e.g. Yes (100V - 300V)' },
        { key: 'compWarranty', label: 'Compressor Warranty', placeholder: 'e.g. 10 Years' },
      ],
    },
  ],
  'Table & Pedestal Fans': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'sweep', label: 'Sweep Size', placeholder: 'e.g. 400 mm / 1200 mm' },
        { key: 'motorType', label: 'Motor Type', placeholder: 'e.g. BLDC Energy Efficient' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Motor & Airflow',
      fields: [
        { key: 'rpm', label: 'Speed (RPM)', placeholder: 'e.g. 1350 RPM' },
        { key: 'airDelivery', label: 'Air Delivery', placeholder: 'e.g. 230 CMM' },
        { key: 'blades', label: 'Number of Blades', placeholder: 'e.g. 3 Aerodynamic Blades' },
      ],
    },
    {
      title: 'Power & Controls',
      fields: [
        { key: 'wattage', label: 'Power Consumption', placeholder: 'e.g. 28 Watts' },
        { key: 'remote', label: 'Remote Control', placeholder: 'e.g. Yes (RF Smart Remote)' },
      ],
    },
  ],
  'Smart TVs': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'screenSize', label: 'Screen Size', placeholder: 'e.g. 55 Inches' },
        { key: 'os', label: 'Smart TV OS', placeholder: 'e.g. Google TV / WebOS' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Display & Picture',
      fields: [
        { key: 'resolution', label: 'Resolution', placeholder: 'e.g. 4K Ultra HD (3840 x 2160)' },
        { key: 'panel', label: 'Display Technology', placeholder: 'e.g. QLED / OLED' },
        { key: 'refreshRate', label: 'Refresh Rate', placeholder: 'e.g. 120 Hz' },
        { key: 'hdr', label: 'HDR Support', placeholder: 'e.g. Dolby Vision, HDR10+' },
      ],
    },
    {
      title: 'Audio & Connectivity',
      fields: [
        { key: 'soundOutput', label: 'Sound Output', placeholder: 'e.g. 30W Dolby Atmos' },
        { key: 'ports', label: 'HDMI & USB Ports', placeholder: 'e.g. 3x HDMI, 2x USB' },
        { key: 'wireless', label: 'Wireless', placeholder: 'e.g. Dual-Band Wi-Fi, Bluetooth 5.2' },
      ],
    },
  ],
  Smartphones: [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'os', label: 'Operating System', placeholder: 'e.g. Android 15 / iOS 18' },
        { key: 'network', label: 'Cellular Technology', placeholder: 'e.g. 5G Dual SIM' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Processor & Memory',
      fields: [
        { key: 'chipset', label: 'Processor', placeholder: 'e.g. Snapdragon 8 Elite' },
        { key: 'ramStorage', label: 'RAM & Storage', placeholder: 'e.g. 8 GB RAM | 256 GB Storage' },
      ],
    },
    {
      title: 'Display & Camera',
      fields: [
        { key: 'display', label: 'Display', placeholder: 'e.g. 6.7" 120Hz AMOLED' },
        { key: 'rearCam', label: 'Rear Camera', placeholder: 'e.g. 50MP OIS + 12MP Ultra-Wide' },
        { key: 'frontCam', label: 'Front Camera', placeholder: 'e.g. 32MP Selfie' },
      ],
    },
    {
      title: 'Battery & Charging',
      fields: [
        { key: 'battery', label: 'Battery Capacity', placeholder: 'e.g. 5000 mAh' },
        { key: 'charging', label: 'Fast Charging', placeholder: 'e.g. 80W SuperVOOC' },
      ],
    },
  ],
  'Washing Machines': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacityKg', label: 'Capacity', placeholder: 'e.g. 8.0 kg' },
        { key: 'loadType', label: 'Access Location', placeholder: 'e.g. Front Load / Top Load' },
        { key: 'starRating', label: 'Energy Rating', placeholder: 'e.g. 5 Star BEE' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Wash Performance',
      fields: [
        { key: 'spinSpeed', label: 'Maximum Rotational Speed', placeholder: 'e.g. 1400 RPM' },
        { key: 'programs', label: 'Wash Programs', placeholder: 'e.g. 15 Programs + Steam Wash' },
        { key: 'motor', label: 'Motor Type', placeholder: 'e.g. Direct Drive Inverter' },
      ],
    },
  ],
  'Kitchen Appliances': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacity', label: 'Capacity', placeholder: 'e.g. 4.5 Litres / 750W' },
        { key: 'material', label: 'Material', placeholder: 'e.g. Stainless Steel / ABS' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Performance & Power',
      fields: [
        { key: 'wattage', label: 'Wattage', placeholder: 'e.g. 750 Watts' },
        { key: 'safety', label: 'Safety Features', placeholder: 'e.g. Auto Shut-Off, Overload Protector' },
      ],
    },
  ],
  'Speakers & Soundbars': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'channels', label: 'Channel Configuration', placeholder: 'e.g. 5.1.2 Channel Dolby Atmos' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Audio & Connectivity',
      fields: [
        { key: 'output', label: 'Speaker Maximum Output Power', placeholder: 'e.g. 500 Watts RMS' },
        { key: 'connectivity', label: 'Connectivity', placeholder: 'e.g. HDMI eARC, Bluetooth 5.3, Optical' },
      ],
    },
  ],
  'Earbuds & Headphones': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'formFactor', label: 'Form Factor', placeholder: 'e.g. In-Ear TWS / Over-Ear ANC' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Audio & Battery',
      fields: [
        { key: 'anc', label: 'Noise Control', placeholder: 'e.g. 48dB Active Noise Cancellation' },
        { key: 'playtime', label: 'Total Playtime', placeholder: 'e.g. Up to 40 Hours' },
        { key: 'waterproof', label: 'Water Resistance', placeholder: 'e.g. IPX5 Sweat & Splash Proof' },
      ],
    },
  ],
  Smartwatches: [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'dialSize', label: 'Case Size', placeholder: 'e.g. 46mm AMOLED' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Health & Battery',
      fields: [
        { key: 'sensors', label: 'Health Sensors', placeholder: 'e.g. SpO2, Heart Rate, Sleep, GPS' },
        { key: 'battery', label: 'Battery Life', placeholder: 'e.g. Up to 7 Days' },
      ],
    },
  ],
  'Air Coolers': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'tankCap', label: 'Reservoir Capacity', placeholder: 'e.g. 55 Litres' },
        { key: 'coolerType', label: 'Mounting Type', placeholder: 'e.g. Desert Cooler / Tower Cooler' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Cooling & Airflow',
      fields: [
        { key: 'airThrow', label: 'Air Throw Distance', placeholder: 'e.g. 45 Feet' },
        { key: 'pads', label: 'Cooling Pads', placeholder: 'e.g. 3-Side Honeycomb Pads' },
      ],
    },
  ],
  'Water Heaters (Geysers)': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacityL', label: 'Tank Capacity', placeholder: 'e.g. 15 Litres' },
        { key: 'starRating', label: 'Energy Rating', placeholder: 'e.g. 5 Star BEE' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Tank & Safety',
      fields: [
        { key: 'pressure', label: 'Max Operating Pressure', placeholder: 'e.g. 8 Bar (High-Rise Ready)' },
        { key: 'element', label: 'Heating Element', placeholder: 'e.g. 2000W Glasslined Copper' },
      ],
    },
  ],
  'Inverters & Stabilizers': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'capacityVA', label: 'Capacity (VA / kVA)', placeholder: 'e.g. 1100 VA / 4 kVA' },
        { key: 'waveType', label: 'Wave Output', placeholder: 'e.g. Pure Sine Wave' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Input & Protection',
      fields: [
        { key: 'workingRange', label: 'Working Input Range', placeholder: 'e.g. 130V - 300V' },
        { key: 'protection', label: 'Safety Protection', placeholder: 'e.g. Overload, Short-Circuit, Low/High Cut' },
      ],
    },
  ],
  'Gaming & Peripherals': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'platform', label: 'Platform Compatibility', placeholder: 'e.g. PS5 / PC / Xbox' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Performance & Connectivity',
      fields: [
        { key: 'connectivity', label: 'Connectivity', placeholder: 'e.g. 2.4GHz Wireless / USB-C Wired' },
        { key: 'features', label: 'Gaming Features', placeholder: 'e.g. 1ms Low Latency, RGB Backlit' },
      ],
    },
  ],
  'Smart Home & Security': [
    {
      title: 'Additional details',
      fields: [
        ...COMMON_ADDITIONAL_BASE,
        { key: 'resolution', label: 'Video Capture Resolution', placeholder: 'e.g. 2K QHD / 1080p FHD' },
      ],
    },
    COMMON_ITEM_DETAILS,
    {
      title: 'Smart Features & Storage',
      fields: [
        { key: 'voiceControl', label: 'Voice Assistant', placeholder: 'e.g. Works with Alexa & Google Home' },
        { key: 'storage', label: 'Storage Support', placeholder: 'e.g. MicroSD up to 256GB & Cloud' },
      ],
    },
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
    { label: 'Color', value: 'Factory Finish' },
    ...product.specs.map((s) => ({ label: s.label, value: s.value })),
    { label: 'Energy Efficiency', value: `${product.beeStars} Star Rating` },
    { label: 'Delivery & Installation', value: product.deliveryNote },
    { label: 'Voltage', value: '240 Volts (AC 50Hz)' },
    { label: 'Other Special Features', value: product.highlights.slice(0, 3).join(', ') || product.subtitle },
  ];

  const itemDetailRows = [
    { label: 'Brand Name', value: product.brand },
    { label: 'Model Name', value: product.title.split(',')[0].trim() },
    { label: 'Country of Origin', value: product.origin },
    { label: 'Model Year', value: '2026' },
    { label: 'Model Number', value: product.modelCode || product.sku },
    { label: 'Box Contents', value: 'Main Unit, Warranty Card, User Manual' },
    { label: 'Manufacturer', value: `${product.brand} Authorized India` },
    { label: 'Seller', value: product.seller },
    { label: 'Item Type Name', value: product.categoryLabel },
    { label: 'Warranty Description', value: '1 Year Comprehensive Brand Warranty' },
    { label: 'ASIN / SKU', value: product.sku },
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
