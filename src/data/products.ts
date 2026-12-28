export const productCategories = [
  'Replacement Car Keys',
  'Smart Keys & Fobs',
  'Key Shells & Blades',
  'Transponder Chips',
  'Programming Tools & Diagnostics',
  'Locksmith Accessories',
  'Auto Supplies'
] as const;

export type ProductCategory = typeof productCategories[number];

export type VehicleFitment = {
  make: string;
  model: string;
  years: string;
};

export type Product = {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  brand: string;
  compatibleModels: VehicleFitment[];
  years: string;
  priceZAR: number;
  inStock: boolean;
  description: string;
  specs: Record<string, string>;
  image: string;
};

export const products: Product[] = [
  {
    id: 'vw-polo-remote',
    sku: 'USA-KEY-001',
    name: 'Remote key replacement',
    category: 'Replacement Car Keys',
    brand: 'Unlocked SA sample',
    compatibleModels: [{ make: 'Volkswagen', model: 'Polo', years: '2015–2021' }],
    years: '2015–2021',
    priceZAR: 1150,
    inStock: true,
    description: 'Sample replacement remote key listing. Blade profile and transponder must be checked against your original key and vehicle.',
    specs: { 'Key style': 'Remote with flip blade', 'Buttons': '3-button layout', 'Programming': 'Vehicle-specific; ask before ordering' },
    image: 'assets/products/remote-key-placeholder.svg'
  },
  {
    id: 'toyota-corolla-smart',
    sku: 'USA-KEY-002',
    name: 'Proximity smart key',
    category: 'Smart Keys & Fobs',
    brand: 'Unlocked SA sample',
    compatibleModels: [{ make: 'Toyota', model: 'Corolla', years: '2019–2023' }],
    years: '2019–2023',
    priceZAR: 1890,
    inStock: false,
    description: 'Sample proximity-key listing. Confirm frequency, button layout and immobiliser compatibility before purchase.',
    specs: { 'Key style': 'Smart proximity fob', 'Buttons': '4-button layout', 'Programming': 'Vehicle-specific; ask before ordering' },
    image: 'assets/products/smart-key-placeholder.svg'
  },
  {
    id: 'ford-ranger-shell',
    sku: 'USA-SHL-003',
    name: 'Flip key shell with blade',
    category: 'Key Shells & Blades',
    brand: 'Unlocked SA sample',
    compatibleModels: [{ make: 'Ford', model: 'Ranger', years: '2016–2022' }],
    years: '2016–2022',
    priceZAR: 295,
    inStock: true,
    description: 'Replacement outer shell for a worn flip key. Reuse your existing electronics after checking the shell shape.',
    specs: { 'Key style': 'Flip shell', 'Blade': 'Uncut sample blade included', 'Electronics': 'Not included' },
    image: 'assets/products/key-shell-placeholder.svg'
  },
  {
    id: 'hyundai-i20-remote',
    sku: 'USA-KEY-004',
    name: 'Remote key and transponder',
    category: 'Replacement Car Keys',
    brand: 'Unlocked SA sample',
    compatibleModels: [{ make: 'Hyundai', model: 'i20', years: '2015–2020' }],
    years: '2015–2020',
    priceZAR: 980,
    inStock: true,
    description: 'Sample remote-key listing for fitment enquiries. Vehicle identification and key matching are required.',
    specs: { 'Key style': 'Remote key with blade', 'Buttons': '3-button layout', 'Programming': 'Vehicle-specific; ask before ordering' },
    image: 'assets/products/remote-key-placeholder.svg'
  },
  {
    id: 'kia-rio-shell',
    sku: 'USA-SHL-005',
    name: 'Remote key replacement shell',
    category: 'Key Shells & Blades',
    brand: 'Unlocked SA sample',
    compatibleModels: [{ make: 'Kia', model: 'Rio', years: '2017–2022' }],
    years: '2017–2022',
    priceZAR: 245,
    inStock: true,
    description: 'Replacement case for a damaged remote key. Compare the internal layout and blade profile before ordering.',
    specs: { 'Key style': 'Remote shell', 'Buttons': '3-button layout', 'Electronics': 'Not included' },
    image: 'assets/products/key-shell-placeholder.svg'
  },
  {
    id: 'bmw-3-series-smart',
    sku: 'USA-KEY-006',
    name: 'Smart remote fob',
    category: 'Smart Keys & Fobs',
    brand: 'Unlocked SA sample',
    compatibleModels: [{ make: 'BMW', model: '3 Series', years: '2016–2020' }],
    years: '2016–2020',
    priceZAR: 2450,
    inStock: false,
    description: 'Sample smart-fob listing. Key generation and vehicle system compatibility must be confirmed by a technician.',
    specs: { 'Key style': 'Proximity smart fob', 'Buttons': '4-button layout', 'Programming': 'Vehicle-specific; ask before ordering' },
    image: 'assets/products/smart-key-placeholder.svg'
  },
  {
    id: 'merc-c-class-shell',
    sku: 'USA-SHL-007',
    name: 'Remote key case',
    category: 'Key Shells & Blades',
    brand: 'Unlocked SA sample',
    compatibleModels: [{ make: 'Mercedes-Benz', model: 'C-Class', years: '2014–2020' }],
    years: '2014–2020',
    priceZAR: 390,
    inStock: true,
    description: 'Sample replacement case for a worn remote. Match the shape and internal button layout to your existing key.',
    specs: { 'Key style': 'Remote shell', 'Buttons': '3-button layout', 'Electronics': 'Not included' },
    image: 'assets/products/key-shell-placeholder.svg'
  },
  {
    id: 'audi-a3-chip',
    sku: 'USA-CHP-008',
    name: 'Transponder chip',
    category: 'Transponder Chips',
    brand: 'Unlocked SA sample',
    compatibleModels: [{ make: 'Audi', model: 'A3', years: '2013–2018' }],
    years: '2013–2018',
    priceZAR: 180,
    inStock: true,
    description: 'Sample transponder chip listing. Chip type and coding requirements vary by vehicle and key.',
    specs: { 'Part type': 'Transponder chip', 'Supply': 'Single sample unit', 'Coding': 'Vehicle-specific; ask before ordering' },
    image: 'assets/products/transponder-placeholder.svg'
  },
  {
    id: 'universal-key-programmer',
    sku: 'USA-DIA-009',
    name: 'Key programming interface',
    category: 'Programming Tools & Diagnostics',
    brand: 'Unlocked SA sample',
    compatibleModels: [],
    years: 'Vehicle coverage varies',
    priceZAR: 7850,
    inStock: false,
    description: 'Illustrative diagnostic-tool listing. Confirm supported makes, software, licensing and device version before purchase.',
    specs: { 'Part type': 'Diagnostic interface', 'Connection': 'USB sample specification', 'Coverage': 'Confirm supported vehicles' },
    image: 'assets/products/diagnostic-tool-placeholder.svg'
  },
  {
    id: 'locksmith-pick-set',
    sku: 'USA-ACC-010',
    name: 'Precision locksmith tool set',
    category: 'Locksmith Accessories',
    brand: 'Unlocked SA sample',
    compatibleModels: [],
    years: 'Not vehicle-specific',
    priceZAR: 1240,
    inStock: true,
    description: 'Sample professional locksmith accessory listing. Check tool type, contents and local requirements before ordering.',
    specs: { 'Part type': 'Hand-tool set', 'Use': 'Locksmith workshop accessory', 'Contents': 'Confirm set configuration' },
    image: 'assets/products/locksmith-tools-placeholder.svg'
  },
  {
    id: 'coin-cell-battery-pack',
    sku: 'USA-AUT-011',
    name: 'Remote key battery pack',
    category: 'Auto Supplies',
    brand: 'Unlocked SA sample',
    compatibleModels: [],
    years: 'Not vehicle-specific',
    priceZAR: 95,
    inStock: true,
    description: 'Sample replacement battery listing. Check the battery code printed on your original cell before ordering.',
    specs: { 'Part type': 'Coin-cell battery', 'Pack size': '2 sample cells', 'Compatibility': 'Confirm battery code' },
    image: 'assets/products/auto-supplies-placeholder.svg'
  },
  {
    id: 'key-tag-assortment',
    sku: 'USA-ACC-012',
    name: 'Key identification tags',
    category: 'Locksmith Accessories',
    brand: 'Unlocked SA sample',
    compatibleModels: [],
    years: 'Not vehicle-specific',
    priceZAR: 160,
    inStock: true,
    description: 'Sample assorted tags for organising keys in a workshop or fleet setting.',
    specs: { 'Part type': 'Key tags', 'Pack size': 'Assorted sample pack', 'Use': 'Key identification and organisation' },
    image: 'assets/products/locksmith-tools-placeholder.svg'
  }
];
