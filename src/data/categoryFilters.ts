import { CategoryName, Product } from './products';

export interface DynamicFilterOption {
  id: string;
  label: string;
  match: (p: Product) => boolean;
}

export interface DynamicFilterGroup {
  id: string;
  title: string;
  options: DynamicFilterOption[];
}

const txt = (p: Product) => `${p.title} ${p.categoryLabel} ${p.highlights.join(' ')}`.toLowerCase();

export const CATEGORY_FILTERS: Record<CategoryName, DynamicFilterGroup[]> = {
  'Air Conditioners': [
    {
      id: 'ac-type',
      title: 'AC Type',
      options: [
        { id: 'ac-split', label: 'Split AC', match: (p) => txt(p).includes('split ac') || txt(p).includes('sac') },
        { id: 'ac-window', label: 'Window AC', match: (p) => txt(p).includes('window ac') || txt(p).includes('wac') },
        { id: 'ac-hotcold', label: 'Hot & Cold', match: (p) => txt(p).includes('hot and cold') },
      ],
    },
    {
      id: 'ac-ton',
      title: 'Capacity (Tonnage)',
      options: [
        { id: 'ac-1t', label: '0.8 – 1.0 Ton', match: (p) => /0\.83t|1ton|1\.0t|123 |133s/.test(txt(p)) },
        { id: 'ac-15t', label: '1.5 Ton', match: (p) => /1\.5t|183|193|18i|18k|18n|318|518|41489|5000cc|5050|5130|5150|5250/.test(txt(p)) },
        { id: 'ac-2t', label: '2.0 – 2.2 Ton', match: (p) => /2\.2t|2ton|324|7002cc/.test(txt(p)) },
      ],
    },
    {
      id: 'ac-tech',
      title: 'Compressor & Star Rating',
      options: [
        { id: 'ac-inv', label: 'Inverter', match: (p) => txt(p).includes('inv') && !txt(p).includes('non-inv') && !txt(p).includes('non inv') },
        { id: 'ac-noninv', label: 'Fixed Speed (Non-Inverter)', match: (p) => txt(p).includes('non-inv') || txt(p).includes('non inv') || txt(p).includes('fix') },
        { id: 'ac-5s', label: '5 Star', match: (p) => txt(p).includes('5*') || txt(p).includes('5 star') },
        { id: 'ac-3s', label: '3 Star', match: (p) => txt(p).includes('3*') || txt(p).includes('3 star') },
      ],
    },
  ],
  'Refrigerators & Freezers': [
    {
      id: 'ref-type',
      title: 'Product Type',
      options: [
        { id: 'ref-fridge', label: 'Refrigerator', match: (p) => txt(p).includes('fridge') },
        { id: 'ref-freezer', label: 'Deep Freezer', match: (p) => txt(p).includes('deep freezer') },
        { id: 'ref-minibar', label: 'Mini Bar (48L – 100L)', match: (p) => /minibar|mini bar|48l|50l|92l|100l/.test(txt(p)) },
        { id: 'ref-trolly', label: 'Fridge Stand / Trolley', match: (p) => txt(p).includes('trolly') || txt(p).includes('choki') },
      ],
    },
    {
      id: 'ref-cap',
      title: 'Capacity Range',
      options: [
        { id: 'ref-180', label: '175L – 215L', match: (p) => /175l|180l|181l|182l|183l|184l|185l|187l|188l|190l|192l|197l|205l|207l|215l/.test(txt(p)) },
        { id: 'ref-230', label: '220L – 270L', match: (p) => /219l|222l|230l|231l|235l|236l|240l|241l|242l|251l|261l/.test(txt(p)) },
        { id: 'ref-300', label: '300L – 600L+', match: (p) => /322l|325l|327l|328l|331l|355l|358l|445l|580l|596l|598l|602l/.test(txt(p)) },
      ],
    },
  ],
  'Washing Machines': [
    {
      id: 'wm-type',
      title: 'Machine Type',
      options: [
        { id: 'wm-semi', label: 'Semi-Automatic', match: (p) => txt(p).includes('semi automatic') },
        { id: 'wm-tl', label: 'Fully Automatic Top Load', match: (p) => txt(p).includes('(tl)') },
        { id: 'wm-fl', label: 'Fully Automatic Front Load', match: (p) => txt(p).includes('(fl)') },
        { id: 'wm-dw', label: 'Dishwasher', match: (p) => txt(p).includes('dish washer') },
      ],
    },
    {
      id: 'wm-cap',
      title: 'Wash Capacity',
      options: [
        { id: 'wm-6-75', label: '6 kg – 7.5 kg', match: (p) => /6 kg|6\.5kg|7 kg|7kg|7\.2kg|7\.5kg/.test(txt(p)) },
        { id: 'wm-8-95', label: '8 kg – 9.5 kg', match: (p) => /8 kg|8kg|8\.5|9 kg|9kg|9\.0|9\.5/.test(txt(p)) },
        { id: 'wm-10plus', label: '10 kg – 14 kg', match: (p) => /10 kg|10kg|10\.5|11kg|12kg|12 kg|14kg/.test(txt(p)) },
      ],
    },
  ],
  'Air Coolers': [
    {
      id: 'cool-style',
      title: 'Cooler Style',
      options: [
        { id: 'cool-tower', label: 'Tower / Slim / Diet', match: (p) => /tower|diet|slim/.test(txt(p)) },
        { id: 'cool-desert', label: 'Desert / Jumbo / Duct', match: (p) => /jumbo|duct|storm|desert|airforce|cyclone|tornado/.test(txt(p)) },
        { id: 'cool-iron', label: 'Iron / Metal Body', match: (p) => /iron|steel|bheem/.test(txt(p)) },
      ],
    },
    {
      id: 'cool-cap',
      title: 'Tank Capacity',
      options: [
        { id: 'cool-sm', label: 'Up to 55L', match: (p) => /35t|40|50t|55/.test(txt(p)) },
        { id: 'cool-lg', label: '70L – 160L+', match: (p) => /70|80l|95|100|115|120|125|135|160|175|200/.test(txt(p)) },
      ],
    },
  ],
  Fans: [
    {
      id: 'fan-type',
      title: 'Fan Type',
      options: [
        { id: 'fan-ceil', label: 'Ceiling Fan', match: (p) => txt(p).includes('ceiling') },
        { id: 'fan-wall', label: 'Wall Fan', match: (p) => txt(p).includes('wall fan') },
        { id: 'fan-stand', label: 'Pedestal / Standing Fan', match: (p) => txt(p).includes('standing') || txt(p).includes('pedestal') || txt(p).includes('farata') },
        { id: 'fan-table', label: 'Table Fan', match: (p) => txt(p).includes('table fan') },
        { id: 'fan-exh', label: 'Exhaust Fan', match: (p) => txt(p).includes('exhaust') },
      ],
    },
    {
      id: 'fan-feat',
      title: 'Motor & Features',
      options: [
        { id: 'fan-bldc', label: 'BLDC Energy Saver', match: (p) => txt(p).includes('bldc') || txt(p).includes('energion') || txt(p).includes('28w') },
        { id: 'fan-remote', label: 'With Remote', match: (p) => txt(p).includes('remote') },
        { id: 'fan-1200', label: '1200mm Sweep', match: (p) => txt(p).includes('1200') || txt(p).includes('1230') },
      ],
    },
  ],
  'LED & Smart TVs': [
    {
      id: 'tv-size',
      title: 'Screen Size',
      options: [
        { id: 'tv-32', label: '32 Inch', match: (p) => /32"|32 |32g1|32js|32lb|h32/.test(txt(p)) },
        { id: 'tv-43', label: '43 Inch', match: (p) => /43"|43 |43s|43q|43p|43g|4309|ua43/.test(txt(p)) },
        { id: 'tv-50plus', label: '50 – 65 Inch', match: (p) => /50|55|65/.test(txt(p)) },
      ],
    },
    {
      id: 'tv-panel',
      title: 'Display Technology',
      options: [
        { id: 'tv-qled', label: 'QLED / NanoCell', match: (p) => txt(p).includes('qled') || txt(p).includes('nano') || txt(p).includes('q1') },
        { id: 'tv-4k', label: '4K Ultra HD', match: (p) => txt(p).includes('4k') || txt(p).includes('ue84') || txt(p).includes('ug23') },
      ],
    },
  ],
  'Speakers & Soundbars': [
    {
      id: 'spk-type',
      title: 'Audio Type',
      options: [
        { id: 'spk-bar', label: 'Soundbar', match: (p) => txt(p).includes('soundbar') || txt(p).includes('juke bar') },
        { id: 'spk-twr', label: 'Tower / Party Speaker', match: (p) => txt(p).includes('tower') || txt(p).includes('turbo') || txt(p).includes('monster') || txt(p).includes('party') },
      ],
    },
  ],
  Chimneys: [
    {
      id: 'chm-tech',
      title: 'Motor & Size',
      options: [
        { id: 'chm-bldc', label: 'BLDC Motor', match: (p) => txt(p).includes('bldc') },
        { id: 'chm-90', label: '90 cm', match: (p) => txt(p).includes('90 cm') },
        { id: 'chm-60', label: '60 cm / Standard', match: (p) => txt(p).includes('60') || !txt(p).includes('90 cm') },
        { id: 'chm-hi', label: 'High Suction (1400+ m³/hr)', match: (p) => /1400|1450|1500|1600|1650/.test(txt(p)) },
      ],
    },
  ],
  'Gas Stoves & Cooktops': [
    {
      id: 'stove-type',
      title: 'Cooktop Type',
      options: [
        { id: 'stv-2b', label: '2 Burner Gas Stove', match: (p) => /2b|2 burner|2burner/.test(txt(p)) },
        { id: 'stv-3b', label: '3 Burner Gas Stove', match: (p) => /3b|3 b|3 burner|3burner/.test(txt(p)) },
        { id: 'stv-4b', label: '4 Burner Gas Stove', match: (p) => /4b|4 burner/.test(txt(p)) },
        { id: 'stv-hob', label: 'Built-in Hob / Hobtop', match: (p) => txt(p).includes('hob') },
        { id: 'stv-ind', label: 'Induction / Infrared Cooktop', match: (p) => txt(p).includes('induction') || txt(p).includes('infrared') },
      ],
    },
  ],
  'Microwaves & Air Fryers': [
    {
      id: 'mw-type',
      title: 'Appliance Type',
      options: [
        { id: 'mw-solo', label: 'Solo Microwave', match: (p) => txt(p).includes('solo') },
        { id: 'mw-conv', label: 'Convection Microwave', match: (p) => txt(p).includes('convection') || txt(p).includes('airfry') || txt(p).includes('air fry') },
        { id: 'mw-otg', label: 'OTG Oven', match: (p) => txt(p).includes('otg') || txt(p).includes('air oven') },
        { id: 'mw-af', label: 'Air Fryer', match: (p) => txt(p).includes('air fryer') || txt(p).includes('airfryer') },
      ],
    },
  ],
  'Mixers, Juicers & Blenders': [
    {
      id: 'mix-type',
      title: 'Appliance Type',
      options: [
        { id: 'mix-mg', label: 'Mixer Grinder', match: (p) => txt(p).includes('mixer grinder') },
        { id: 'mix-jmg', label: 'Juicer Mixer Grinder', match: (p) => txt(p).includes('juicer mixer') },
        { id: 'mix-juc', label: 'Slow / Citrus Juicer', match: (p) => txt(p).includes('juicer') && !txt(p).includes('mixer') },
        { id: 'mix-hb', label: 'Hand Blender', match: (p) => txt(p).includes('hand blender') },
        { id: 'mix-chp', label: 'Chopper / Food Processor', match: (p) => txt(p).includes('chopper') || txt(p).includes('food processor') },
      ],
    },
  ],
  'Kettles, Toasters & Kitchen': [
    {
      id: 'kit-type',
      title: 'Appliance Type',
      options: [
        { id: 'kit-ket', label: 'Electric Kettle', match: (p) => txt(p).includes('kettle') },
        { id: 'kit-tst', label: 'Sandwich Maker / Toaster', match: (p) => txt(p).includes('toaster') || txt(p).includes('panini') || txt(p).includes('sandwich') },
        { id: 'kit-ckr', label: 'Pressure Cooker / Tawa', match: (p) => txt(p).includes('cooker') || txt(p).includes('tawa') },
        { id: 'kit-oth', label: 'Atta Chakki / Egg Boiler / Coffee', match: (p) => /chakki|egg|coffee|bbq|frypan|madani|immersion/.test(txt(p)) },
      ],
    },
  ],
  'Water Purifiers & Dispensers': [
    {
      id: 'wp-type',
      title: 'System Type',
      options: [
        { id: 'wp-pur', label: 'Water Purifier / RO', match: (p) => txt(p).includes('water purifier') },
        { id: 'wp-disp', label: 'Water Dispenser', match: (p) => txt(p).includes('water dispenser') },
        { id: 'wp-cool', label: 'Commercial Water Cooler', match: (p) => txt(p).includes('water cooler') },
      ],
    },
  ],
  'Geysers & Room Heaters': [
    {
      id: 'gey-type',
      title: 'Heating Type',
      options: [
        { id: 'gey-elec', label: 'Electric Geyser', match: (p) => txt(p).includes('electric geyser') },
        { id: 'gey-gas', label: 'Gas Geyser', match: (p) => txt(p).includes('gas geyser') },
        { id: 'gey-room', label: 'Room Heater (Quartz/Halogen/Carbon)', match: (p) => txt(p).includes('room heater') },
        { id: 'gey-ofr', label: 'Oil Filled Radiator (OFR)', match: (p) => txt(p).includes('oil filled') },
      ],
    },
    {
      id: 'gey-cap',
      title: 'Tank Capacity',
      options: [
        { id: 'gey-sm', label: 'Instant (3L – 6L)', match: (p) => /3l|5l|5\.5l|6l/.test(txt(p)) },
        { id: 'gey-md', label: '10L – 15L', match: (p) => /10l|15l/.test(txt(p)) },
        { id: 'gey-lg', label: '25L – 35L', match: (p) => /25l|35l/.test(txt(p)) },
      ],
    },
  ],
  'Irons, Vacuums & Grooming': [
    {
      id: 'ir-type',
      title: 'Category Type',
      options: [
        { id: 'ir-iron', label: 'Dry & Steam Irons', match: (p) => txt(p).includes('iron') || txt(p).includes('garment steamer') },
        { id: 'ir-vac', label: 'Vacuum Cleaners & Air Purifiers', match: (p) => txt(p).includes('vaccum') || txt(p).includes('puriefier') },
        { id: 'ir-grm', label: 'Hair Dryers, Straighteners & Trimmers', match: (p) => txt(p).includes('hair') || txt(p).includes('trimmer') },
        { id: 'ir-sew', label: 'Sewing Machines', match: (p) => txt(p).includes('sewing') },
      ],
    },
  ],
  'Inverters, Stabilizers & Batteries': [
    {
      id: 'inv-type',
      title: 'Power Product Type',
      options: [
        { id: 'inv-inv', label: 'Inverter / UPS', match: (p) => txt(p).includes('inverter') },
        { id: 'inv-stab', label: 'Voltage Stabilizer', match: (p) => txt(p).includes('stablizer') },
        { id: 'inv-bat', label: 'Battery', match: (p) => txt(p).includes('battery') },
      ],
    },
  ],
};

export function resolveActiveFilterGroups(
  activePill: string,
  searchQuery: string
): { contextLabel: string; groups: DynamicFilterGroup[] } {
  if (activePill in CATEGORY_FILTERS) {
    return {
      contextLabel: activePill,
      groups: CATEGORY_FILTERS[activePill as CategoryName],
    };
  }

  const q = searchQuery.trim().toLowerCase();
  if (!q) return { contextLabel: '', groups: [] };

  if (/fan|ceiling|pedestal|exhaust/.test(q))
    return { contextLabel: 'Fans', groups: CATEGORY_FILTERS.Fans };
  if (/fridge|refrigerator|freezer/.test(q))
    return { contextLabel: 'Refrigerators & Freezers', groups: CATEGORY_FILTERS['Refrigerators & Freezers'] };
  if (/ac|air condition|split|window/.test(q))
    return { contextLabel: 'Air Conditioners', groups: CATEGORY_FILTERS['Air Conditioners'] };
  if (/wash|dishwasher/.test(q))
    return { contextLabel: 'Washing Machines', groups: CATEGORY_FILTERS['Washing Machines'] };
  if (/cooler/.test(q))
    return { contextLabel: 'Air Coolers', groups: CATEGORY_FILTERS['Air Coolers'] };
  if (/tv|led|qled/.test(q))
    return { contextLabel: 'LED & Smart TVs', groups: CATEGORY_FILTERS['LED & Smart TVs'] };
  if (/speaker|soundbar/.test(q))
    return { contextLabel: 'Speakers & Soundbars', groups: CATEGORY_FILTERS['Speakers & Soundbars'] };
  if (/chimney/.test(q))
    return { contextLabel: 'Chimneys', groups: CATEGORY_FILTERS.Chimneys };
  if (/stove|hob|induction|infrared/.test(q))
    return { contextLabel: 'Gas Stoves & Cooktops', groups: CATEGORY_FILTERS['Gas Stoves & Cooktops'] };
  if (/microwave|otg|air fryer|airfryer/.test(q))
    return { contextLabel: 'Microwaves & Air Fryers', groups: CATEGORY_FILTERS['Microwaves & Air Fryers'] };
  if (/mixer|juicer|blender|chopper/.test(q))
    return { contextLabel: 'Mixers, Juicers & Blenders', groups: CATEGORY_FILTERS['Mixers, Juicers & Blenders'] };
  if (/kettle|toaster|cooker|tawa/.test(q))
    return { contextLabel: 'Kettles, Toasters & Kitchen', groups: CATEGORY_FILTERS['Kettles, Toasters & Kitchen'] };
  if (/water|purifier|dispenser/.test(q))
    return { contextLabel: 'Water Purifiers & Dispensers', groups: CATEGORY_FILTERS['Water Purifiers & Dispensers'] };
  if (/geyser|heater|radiator|ofr/.test(q))
    return { contextLabel: 'Geysers & Room Heaters', groups: CATEGORY_FILTERS['Geysers & Room Heaters'] };
  if (/iron|vacuum|trimmer|hair|sewing/.test(q))
    return { contextLabel: 'Irons, Vacuums & Grooming', groups: CATEGORY_FILTERS['Irons, Vacuums & Grooming'] };
  if (/inverter|stabilizer|stablizer|battery/.test(q))
    return { contextLabel: 'Inverters, Stabilizers & Batteries', groups: CATEGORY_FILTERS['Inverters, Stabilizers & Batteries'] };

  return { contextLabel: '', groups: [] };
}
