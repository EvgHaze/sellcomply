export interface ExtraRule {
  label: string;
  detail: string;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  description: string;
  /** Electrical and electronic equipment -> WEEE producer responsibility. */
  weee: boolean;
  /** Contains or is a battery. */
  batteries: boolean;
  /** Clothing, footwear or household textiles. */
  textiles: boolean;
  /** Requires CE marking under at least one EU directive. */
  ce: boolean;
  extra: ExtraRule[];
  /** Default hazard statements suggested in the label generator. */
  warnings: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics & electricals',
    emoji: '🔌',
    description: 'Chargers, headphones, smart home devices, lamps, kitchen appliances, power banks.',
    weee: true,
    batteries: false,
    textiles: false,
    ce: true,
    extra: [
      { label: 'CE marking', detail: 'EMC, Low Voltage, RoHS, and Radio Equipment Directive where applicable — plus an EU declaration of conformity per product.' },
      { label: 'RoHS', detail: 'Restricted substances must be documented in the technical file.' },
    ],
    warnings: ['heat'],
  },
  {
    id: 'battery-products',
    name: 'Battery-powered products',
    emoji: '🔋',
    description: 'Toys with batteries, torches, e-cigarettes, wireless earbuds, remote controls, button-cell novelties.',
    weee: true,
    batteries: true,
    textiles: false,
    ce: true,
    extra: [
      { label: 'Battery Regulation (EU) 2023/1542', detail: 'Producer registration, labelling and, from 2027, the battery passport for industrial and EV batteries.' },
      { label: 'Button cells', detail: 'Child-resistant packaging and a warning are mandatory for coin/button cells under the Battery Regulation.' },
    ],
    warnings: ['battery', 'choking', 'age3'],
  },
  {
    id: 'apparel',
    name: 'Clothing, footwear & textiles',
    emoji: '👕',
    description: 'Garments, shoes, bags made of textile, bedding, towels, curtains.',
    weee: false,
    batteries: false,
    textiles: true,
    ce: false,
    extra: [
      { label: 'Textile labelling', detail: 'Fibre composition must be stated under Regulation (EU) 1007/2011.' },
      { label: 'REACH Annex XVII', detail: 'Azo dyes, formaldehyde, nickel in metal parts and PFAS restrictions apply to many textile articles.' },
    ],
    warnings: ['age3', 'suffocation'],
  },
  {
    id: 'toys',
    name: 'Toys & games',
    emoji: '🧸',
    description: 'Toys for children under 14, including plush, wooden, electronic and craft toys.',
    weee: false,
    batteries: false,
    textiles: false,
    ce: true,
    extra: [
      { label: 'Toy Safety Directive 2009/48/EC', detail: 'CE marking, conformity assessment and technical documentation are mandatory before sale.' },
      { label: 'Age grading', detail: 'Age warnings and small-part warnings must be in the language of the destination country.' },
    ],
    warnings: ['age3', 'choking', 'suffocation'],
  },
  {
    id: 'cosmetics',
    name: 'Cosmetics & personal care',
    emoji: '🧴',
    description: 'Creams, serums, soaps, make-up, perfumes, toothpaste.',
    weee: false,
    batteries: false,
    textiles: false,
    ce: false,
    extra: [
      { label: 'Cosmetics Regulation (EC) 1223/2009', detail: 'An EU responsible person, a Product Information File and CPNP notification are required before placing on the market.' },
      { label: 'Claims & labelling', detail: 'INCI ingredient list, nominal content, batch code and PAO/BE dates.' },
    ],
    warnings: [],
  },
  {
    id: 'food-contact',
    name: 'Food contact materials',
    emoji: '🍽️',
    description: 'Cups, bottles, lunch boxes, cutlery, kitchen utensils, food packaging sold as a product.',
    weee: false,
    batteries: false,
    textiles: false,
    ce: false,
    extra: [
      { label: 'Framework Regulation (EC) 1935/2004', detail: 'A declaration of compliance and migration testing documentation are required.' },
      { label: 'Plastics Regulation (EU) 10/2011', detail: 'Applies to plastic articles; PPWR adds PFAS limits for food-contact packaging from 12 August 2026.' },
    ],
    warnings: ['heat'],
  },
  {
    id: 'furniture',
    name: 'Furniture & home décor',
    emoji: '🪑',
    description: 'Chairs, shelves, mattresses, mirrors, lamps without electrics, candles.',
    weee: false,
    batteries: false,
    textiles: false,
    ce: false,
    extra: [
      { label: 'General Product Safety Regulation', detail: 'Stability, anchoring instructions and flammability warnings must be supplied.' },
      { label: 'France: furniture EPR', detail: 'Ecomaison registration is required for furniture placed on the French market.' },
    ],
    warnings: ['choking'],
  },
  {
    id: 'jewellery',
    name: 'Jewellery & accessories',
    emoji: '💍',
    description: 'Rings, necklaces, earrings, watches, sunglasses, hair accessories.',
    weee: false,
    batteries: false,
    textiles: false,
    ce: false,
    extra: [
      { label: 'REACH nickel release', detail: 'Nickel release limits apply to items in prolonged skin contact (EN 1811 / EN 12472).' },
      { label: 'Precious metals', detail: 'Hallmarking rules differ per member state.' },
    ],
    warnings: ['choking', 'age3'],
  },
  {
    id: 'sports',
    name: 'Sports & outdoor',
    emoji: '🏕️',
    description: 'Fitness equipment, camping gear, bicycles, helmets, water sports.',
    weee: false,
    batteries: false,
    textiles: false,
    ce: true,
    extra: [
      { label: 'PPE Regulation (EU) 2016/425', detail: 'Helmets and protective equipment require CE marking and an EU type-examination.' },
      { label: 'Machinery Regulation', detail: 'Applies to powered fitness and garden equipment.' },
    ],
    warnings: ['age3', 'water'],
  },
  {
    id: 'chemicals',
    name: 'DIY, cleaning & chemicals',
    emoji: '🧪',
    description: 'Detergents, paints, adhesives, garden chemicals, candles with fragrance.',
    weee: false,
    batteries: false,
    textiles: false,
    ce: false,
    extra: [
      { label: 'CLP Regulation (EC) 1272/2008', detail: 'Classification, hazard pictograms and a Safety Data Sheet are required.' },
      { label: 'Detergents Regulation', detail: 'Ingredient data sheet and dosing information obligations.' },
    ],
    warnings: ['heat', 'water'],
  },
  {
    id: 'pet',
    name: 'Pet supplies',
    emoji: '🐾',
    description: 'Pet beds, bowls, toys, grooming tools, carriers.',
    weee: false,
    batteries: false,
    textiles: false,
    ce: false,
    extra: [
      { label: 'Feed hygiene rules', detail: 'Feed and chews fall under feed law, not GPSR.' },
      { label: 'GPSR warnings', detail: 'Choking and supervision warnings are expected for pet toys.' },
    ],
    warnings: ['choking', 'suffocation'],
  },
  {
    id: 'general',
    name: 'Other consumer goods',
    emoji: '📦',
    description: 'Stationery, kitchen gadgets, gadgets without electronics, promotional items.',
    weee: false,
    batteries: false,
    textiles: false,
    ce: false,
    extra: [],
    warnings: ['age3', 'choking', 'suffocation'],
  },
];

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id);
