import { CategoryName, Product } from './products';

export interface FilterOption {
  id: string;
  label: string;
  match: (p: Product) => boolean;
}

export interface DynamicFilterGroup {
  id: string;
  title: string;
  options: FilterOption[];
}

function textOf(p: Product): string {
  return `${p.title} ${p.subtitle} ${p.highlights.join(' ')} ${p.specs
    .map((s) => `${s.label} ${s.value}`)
    .join(' ')}`.toLowerCase();
}

export const CATEGORY_FILTERS: Record<CategoryName, DynamicFilterGroup[]> = {
  'Air Conditioners': [
    {
      id: 'ac-tonnage',
      title: 'Capacity / Tonnage',
      options: [
        { id: '1ton', label: '1.0 Ton', match: (p) => textOf(p).includes('1 ton') || textOf(p).includes('1.0 ton') },
        { id: '1.5ton', label: '1.5 Ton', match: (p) => textOf(p).includes('1.5 ton') },
      ],
    },
    {
      id: 'ac-star',
      title: 'BEE Energy Rating',
      options: [
        { id: '5star', label: '5 Star Inverter', match: (p) => textOf(p).includes('5 star') },
        { id: '3star', label: '3 Star Inverter', match: (p) => textOf(p).includes('3 star') },
      ],
    },
    {
      id: 'ac-tech',
      title: 'Cooling & Features',
      options: [
        { id: 'conv', label: 'Convertible (4-in-1 / 5-in-1 / 6-in-1)', match: (p) => textOf(p).includes('convertible') || textOf(p).includes('adjustable') },
        { id: 'copper', label: '100% Copper Condenser', match: (p) => textOf(p).includes('copper') },
        { id: '52c', label: '52°C High Ambient Cooling', match: (p) => textOf(p).includes('52°c') },
        { id: 'pm25', label: 'PM 2.5 / Anti-Dust Filter', match: (p) => textOf(p).includes('filter') },
      ],
    },
  ],
  Refrigerators: [
    {
      id: 'ref-door',
      title: 'Configuration / Door Type',
      options: [
        { id: 'single', label: 'Single Door', match: (p) => textOf(p).includes('single door') },
        { id: 'double', label: 'Double Door', match: (p) => textOf(p).includes('double door') },
        { id: 'sbs', label: 'Side-by-Side', match: (p) => textOf(p).includes('side-by-side') },
      ],
    },
    {
      id: 'ref-cap',
      title: 'Capacity',
      options: [
        { id: 'under200', label: 'Under 200 L', match: (p) => /180l|184l/.test(textOf(p)) },
        { id: '200-300', label: '200 L – 300 L', match: (p) => /236l|242l/.test(textOf(p)) },
        { id: '500plus', label: '500 L & Above', match: (p) => textOf(p).includes('596l') },
      ],
    },
    {
      id: 'ref-tech',
      title: 'Cooling Technology',
      options: [
        { id: 'frostfree', label: 'Frost-Free', match: (p) => textOf(p).includes('frost-free') },
        { id: 'direct', label: 'Direct-Cool', match: (p) => textOf(p).includes('direct-cool') },
        { id: 'conv-fridge', label: 'Convertible Freezer', match: (p) => textOf(p).includes('convertible') },
        { id: 'inverter', label: 'Digital / Smart Inverter', match: (p) => textOf(p).includes('inverter') },
      ],
    },
  ],
  'Table & Pedestal Fans': [
    {
      id: 'fan-type',
      title: 'Fan Type',
      options: [
        { id: 'table', label: 'Table Fan', match: (p) => textOf(p).includes('table fan') },
        { id: 'pedestal', label: 'Pedestal Fan', match: (p) => textOf(p).includes('pedestal') },
        { id: 'usb', label: 'USB Rechargeable / Portable', match: (p) => textOf(p).includes('portable') || textOf(p).includes('usb') },
      ],
    },
    {
      id: 'fan-motor',
      title: 'Motor & Power',
      options: [
        { id: 'bldc', label: 'BLDC Energy Saver (32W)', match: (p) => textOf(p).includes('bldc') },
        { id: 'highspeed', label: 'High-Speed (1350+ RPM)', match: (p) => textOf(p).includes('1350') || textOf(p).includes('1360') || textOf(p).includes('high speed') },
      ],
    },
    {
      id: 'fan-sweep',
      title: 'Blade Sweep Size',
      options: [
        { id: '400mm', label: '400 mm', match: (p) => textOf(p).includes('400mm') },
        { id: '110mm', label: '110 mm (Mini)', match: (p) => textOf(p).includes('110mm') },
      ],
    },
    {
      id: 'fan-feat',
      title: 'Features',
      options: [
        { id: 'remote', label: 'Remote Control', match: (p) => textOf(p).includes('remote') },
        { id: 'inverter-run', label: 'Runs on Inverter / Battery', match: (p) => textOf(p).includes('inverter') || textOf(p).includes('battery') },
      ],
    },
  ],
  'Washing Machines': [
    {
      id: 'wm-type',
      title: 'Load & Function Type',
      options: [
        { id: 'front', label: 'Front Load', match: (p) => textOf(p).includes('front load') },
        { id: 'top', label: 'Top Load', match: (p) => textOf(p).includes('top load') },
        { id: 'semi', label: 'Semi-Automatic', match: (p) => textOf(p).includes('semi-automatic') },
      ],
    },
    {
      id: 'wm-cap',
      title: 'Washing Capacity',
      options: [
        { id: '6.5kg', label: '6.5 kg', match: (p) => textOf(p).includes('6.5 kg') },
        { id: '7kg', label: '7 kg', match: (p) => textOf(p).includes('7 kg') },
      ],
    },
    {
      id: 'wm-feat',
      title: 'Wash Features',
      options: [
        { id: 'steam', label: 'Steam / In-Built Heater', match: (p) => textOf(p).includes('steam') || textOf(p).includes('heater') },
        { id: 'dd', label: 'Direct Drive / EcoSilence', match: (p) => textOf(p).includes('direct drive') || textOf(p).includes('ecosilence') },
      ],
    },
  ],
  'Smart TVs': [
    {
      id: 'tv-size',
      title: 'Screen Size',
      options: [
        { id: '43', label: '43 inch', match: (p) => textOf(p).includes('43"') },
        { id: '55', label: '55 inch', match: (p) => textOf(p).includes('55"') },
      ],
    },
    {
      id: 'tv-panel',
      title: 'Display Technology',
      options: [
        { id: 'oled', label: 'OLED evo', match: (p) => textOf(p).includes('oled') },
        { id: 'led4k', label: '4K Ultra HD LED', match: (p) => textOf(p).includes('4k') && !textOf(p).includes('oled') },
        { id: 'dolby', label: 'Dolby Vision / Atmos', match: (p) => textOf(p).includes('dolby') },
      ],
    },
    {
      id: 'tv-os',
      title: 'Smart TV Platform',
      options: [
        { id: 'googletv', label: 'Google TV', match: (p) => textOf(p).includes('google tv') },
        { id: 'webos', label: 'LG webOS', match: (p) => textOf(p).includes('webos') },
        { id: 'tizen', label: 'Samsung Tizen / Bixby', match: (p) => textOf(p).includes('bixby') || p.brand === 'Samsung' },
      ],
    },
  ],
  'Speakers & Soundbars': [
    {
      id: 'spk-type',
      title: 'Audio Type',
      options: [
        { id: 'soundbar', label: '5.1ch Soundbar', match: (p) => textOf(p).includes('soundbar') },
        { id: 'portable', label: 'Portable Bluetooth Speaker', match: (p) => textOf(p).includes('portable') },
        { id: 'party', label: 'Party Speaker (100W)', match: (p) => textOf(p).includes('party') },
      ],
    },
    {
      id: 'spk-feat',
      title: 'Features',
      options: [
        { id: 'dolby-audio', label: 'Dolby Audio / Digital', match: (p) => textOf(p).includes('dolby') },
        { id: 'ip67', label: 'IP67 Waterproof', match: (p) => textOf(p).includes('ip67') },
      ],
    },
  ],
  Smartphones: [
    {
      id: 'mob-mem',
      title: 'RAM & Storage',
      options: [
        { id: '128gb', label: '128 GB Storage', match: (p) => textOf(p).includes('128gb') },
        { id: '256gb', label: '256 GB Storage', match: (p) => textOf(p).includes('256gb') },
        { id: '12ram', label: '12 GB RAM', match: (p) => textOf(p).includes('12gb') },
      ],
    },
    {
      id: 'mob-feat',
      title: 'Camera & Charging',
      options: [
        { id: '200mp', label: '200MP Pro Camera', match: (p) => textOf(p).includes('200mp') },
        { id: 'fastchg', label: '100W+ Fast Charging', match: (p) => textOf(p).includes('100w') || textOf(p).includes('120w') },
        { id: 'ip68', label: 'IP68 Water Resistant', match: (p) => textOf(p).includes('ip68') },
      ],
    },
  ],
  'Laptops & Tablets': [
    {
      id: 'lap-type',
      title: 'Device Type',
      options: [
        { id: 'gaming-lap', label: 'Gaming Laptop (RTX)', match: (p) => textOf(p).includes('rtx') },
        { id: 'thin-lap', label: 'Thin & Light / Everyday', match: (p) => textOf(p).includes('macbook') || textOf(p).includes('pavilion') },
        { id: 'tablet', label: 'Android Tablet', match: (p) => textOf(p).includes('tab') },
      ],
    },
    {
      id: 'lap-cpu',
      title: 'Processor',
      options: [
        { id: 'm3', label: 'Apple M3', match: (p) => textOf(p).includes('m3') },
        { id: 'i5', label: 'Intel Core i5', match: (p) => textOf(p).includes('core i5') },
        { id: 'ryzen7', label: 'AMD Ryzen 7', match: (p) => textOf(p).includes('ryzen 7') },
      ],
    },
  ],
  'Earbuds & Headphones': [
    {
      id: 'aud-type',
      title: 'Form Factor',
      options: [
        { id: 'overear', label: 'Over-Ear Headphones', match: (p) => textOf(p).includes('headphones') },
        { id: 'tws', label: 'TWS Earbuds', match: (p) => textOf(p).includes('earbuds') || textOf(p).includes('airpods') },
      ],
    },
    {
      id: 'aud-anc',
      title: 'Noise & Battery',
      options: [
        { id: 'anc', label: 'Active Noise Cancellation', match: (p) => textOf(p).includes('anc') || textOf(p).includes('noise cancel') },
        { id: 'longbat', label: '40+ Hours Playback', match: (p) => /42 hours|43 hours|70 hours/.test(textOf(p)) },
      ],
    },
  ],
  Smartwatches: [
    {
      id: 'wat-feat',
      title: 'Display & Health',
      options: [
        { id: 'amoled', label: 'AMOLED / OLED Display', match: (p) => textOf(p).includes('amoled') || textOf(p).includes('oled') },
        { id: 'gps', label: 'Built-in GPS', match: (p) => textOf(p).includes('gps') },
        { id: 'btcall', label: 'Bluetooth Calling', match: (p) => textOf(p).includes('calling') },
      ],
    },
  ],
  'Kitchen Appliances': [
    {
      id: 'kit-type',
      title: 'Appliance Type',
      options: [
        { id: 'mixer', label: 'Mixer Grinder', match: (p) => textOf(p).includes('mixer') },
        { id: 'airfryer', label: 'Air Fryer', match: (p) => textOf(p).includes('air fryer') },
        { id: 'microwave', label: 'Convection Microwave', match: (p) => textOf(p).includes('microwave') },
        { id: 'induction', label: 'Induction Cooktop', match: (p) => textOf(p).includes('induction') },
      ],
    },
  ],
  'Air Coolers': [
    {
      id: 'coo-type',
      title: 'Cooler Type & Tank',
      options: [
        { id: 'personal', label: 'Personal / Tower (12L–36L)', match: (p) => textOf(p).includes('12l') || textOf(p).includes('36l') },
        { id: 'desert', label: 'Desert Cooler (75L)', match: (p) => textOf(p).includes('75l') },
        { id: 'honeycomb', label: 'Honeycomb Pads', match: (p) => textOf(p).includes('honeycomb') || textOf(p).includes('hexacool') },
      ],
    },
  ],
  'Water Heaters (Geysers)': [
    {
      id: 'gey-type',
      title: 'Geyser Type & Capacity',
      options: [
        { id: 'storage15', label: 'Storage (15L · 5 Star)', match: (p) => textOf(p).includes('15l') },
        { id: 'instant3', label: 'Instant (3L · 3000W)', match: (p) => textOf(p).includes('3l') },
      ],
    },
  ],
  'Inverters & Stabilizers': [
    {
      id: 'inv-type',
      title: 'Power Equipment Type',
      options: [
        { id: 'inverter', label: 'Pure Sine Wave Inverter', match: (p) => textOf(p).includes('inverter') && !textOf(p).includes('stabilizer') },
        { id: 'stabilizer', label: 'AC Voltage Stabilizer', match: (p) => textOf(p).includes('stabilizer') },
      ],
    },
  ],
  'Gaming & Peripherals': [
    {
      id: 'gam-type',
      title: 'Gaming Category',
      options: [
        { id: 'console', label: 'PlayStation 5 Console', match: (p) => textOf(p).includes('playstation') },
        { id: 'monitor', label: '180Hz Gaming Monitor', match: (p) => textOf(p).includes('monitor') },
        { id: 'mouse-kb', label: 'Mouse & Mechanical Keyboards', match: (p) => textOf(p).includes('mouse') || textOf(p).includes('keyboard') },
      ],
    },
  ],
  'Smart Home & Security': [
    {
      id: 'smt-type',
      title: 'Smart Device Type',
      options: [
        { id: 'cctv', label: '360° Wi-Fi Security Camera', match: (p) => textOf(p).includes('camera') || textOf(p).includes('cctv') },
        { id: 'alexa', label: 'Alexa Smart Speaker', match: (p) => textOf(p).includes('echo') || textOf(p).includes('alexa') },
        { id: 'router', label: 'Wi-Fi 6 Router', match: (p) => textOf(p).includes('router') },
      ],
    },
  ],
};

const SEARCH_KEYWORDS: { pattern: RegExp; category: CategoryName }[] = [
  { pattern: /\b(ac|acs|split ac|inverter ac|air conditioner)\b/i, category: 'Air Conditioners' },
  { pattern: /\b(fridge|refrigerator|freezer)\b/i, category: 'Refrigerators' },
  { pattern: /\b(fan|fans|pedestal|table fan|bldc)\b/i, category: 'Table & Pedestal Fans' },
  { pattern: /\b(wash|washing machine|washer|front load|top load)\b/i, category: 'Washing Machines' },
  { pattern: /\b(tv|tvs|oled|4k|bravia|smart tv)\b/i, category: 'Smart TVs' },
  { pattern: /\b(speaker|soundbar|partybox|bluetooth speaker)\b/i, category: 'Speakers & Soundbars' },
  { pattern: /\b(phone|smartphone|iphone|galaxy|oneplus|redmi|5g)\b/i, category: 'Smartphones' },
  { pattern: /\b(laptop|macbook|tablet|tab|rtx|pavilion|loq)\b/i, category: 'Laptops & Tablets' },
  { pattern: /\b(earbud|headphone|airpods|anc|airdopes)\b/i, category: 'Earbuds & Headphones' },
  { pattern: /\b(watch|smartwatch|amoled)\b/i, category: 'Smartwatches' },
  { pattern: /\b(kitchen|mixer|grinder|air fryer|microwave|induction)\b/i, category: 'Kitchen Appliances' },
  { pattern: /\b(cooler|air cooler|desert|honeycomb)\b/i, category: 'Air Coolers' },
  { pattern: /\b(geyser|water heater|heater)\b/i, category: 'Water Heaters (Geysers)' },
  { pattern: /\b(inverter|stabilizer|ups|v-guard)\b/i, category: 'Inverters & Stabilizers' },
  { pattern: /\b(gaming|ps5|monitor|mouse|keyboard)\b/i, category: 'Gaming & Peripherals' },
  { pattern: /\b(cctv|camera|echo|alexa|router|smart home)\b/i, category: 'Smart Home & Security' },
];

export function resolveActiveFilterGroups(
  activePill: string,
  searchQuery: string
): { contextLabel: string | null; groups: DynamicFilterGroup[] } {
  if (activePill in CATEGORY_FILTERS) {
    const cat = activePill as CategoryName;
    return { contextLabel: cat, groups: CATEGORY_FILTERS[cat] };
  }

  if (searchQuery.trim()) {
    for (const rule of SEARCH_KEYWORDS) {
      if (rule.pattern.test(searchQuery)) {
        return { contextLabel: rule.category, groups: CATEGORY_FILTERS[rule.category] };
      }
    }
  }

  return { contextLabel: null, groups: [] };
}
