/**
 * ZUBBY TECK COMPUTERS GADGET & COMMUNICATION SERVICE
 * Curated Nigerian Tech Store Catalog (46 Unique Products across 13 Brands — Zero Duplicate Thumbnails)
 * Cross-checked Nigerian Naira (₦) Pricing with Discounted Sale & Cancelled Original Prices
 */

window.ZUBBY_STORE = {
  name: 'ZUBBY TECK',
  companyFullName: 'ZUBBY TECK COMPUTERS GADGET & COMMUNICATION SERVICE',
  tagline: 'Trusted & Reliable Smartphones, Laptops, iPads, PlayStation & Accessories in Owerri.',
  whatsappDisplay: '09013007188',
  whatsappRaw: '2349013007188',
  officePhoneDisplay: '08144158418',
  officePhoneRaw: '+2348144158418',
  email: 'zubbyteckcomputers@gmail.com',
  // Paste your FREE Google OAuth 2.0 Web Client ID from console.cloud.google.com to activate live 1-tap Google Account Picker popup:
  googleClientId: '',
  shops: [
    {
      id: 'shop-1',
      name: 'First Shop (Main Branch)',
      address: 'NO: 1 TETLOW ROAD BY BANK ROAD, OWERRI',
      mapQuery: '1 Tetlow Road by Bank Road, Owerri, Imo State, Nigeria',
      note: 'Walk-in sales, instant device testing & pickup'
    },
    {
      id: 'shop-2',
      name: 'Second Shop (Annex Branch)',
      address: 'NO: 5 TETLOW ROAD BY NJEMANZE STR., OWERRI',
      mapQuery: '5 Tetlow Road by Njemanze Street, Owerri, Imo State, Nigeria',
      note: 'Gadget sales, laptop setups & customer support'
    }
  ]
};

window.ZUBBY_CATEGORIES = [
  { id: 'iphones', label: 'iPhones', shortLabel: 'iPhones', route: '#/iphones', image: './assets/iphone-18-pro-max.jpg' },
  { id: 'laptops', label: 'Mac & Laptops', shortLabel: 'Mac & Laptops', route: '#/laptops', image: './assets/macbook-spaceblack.jpg' },
  { id: 'ipads', label: 'iPads', shortLabel: 'iPads', route: '#/ipads', image: './assets/ipad-pro.jpg' },
  { id: 'smartphones', label: 'Android & Pixel', shortLabel: 'Android & Pixel', route: '#/smartphones', image: './assets/google-pixel-8-pro.jpg' },
  { id: 'gaming', label: 'PlayStation & Gaming', shortLabel: 'Gaming', route: '#/gaming', image: './assets/ps5-slim-photo.jpg' },
  { id: 'audio', label: 'AirPods & Audio', shortLabel: 'Audio', route: '#/audio', image: './assets/airpods-pro-studio.jpg' },
  { id: 'accessories', label: 'Chargers & Hubs', shortLabel: 'Accessories', route: '#/accessories', image: './assets/gan-fast-charger-65w.jpg' },
  { id: 'shop', label: 'Shop All Tech', shortLabel: 'Shop All', route: '#/shop', image: './assets/dell-latitude-7430.jpg' }
];

window.ZUBBY_HERO_SLIDES = [
  {
    id: 'slide-brand',
    route: '#/iphones',
    title: 'ZUBBY TECK — Trusted & Reliable Tech Store',
    subtitle: 'Authentic Brand New & clean UK Used iPhones, Androids, MacBooks, Laptops, iPads & PlayStation in Owerri.',
    cta: 'Shop Phones',
    themeClass: 'slide-navy',
    image: './assets/iphone-18-pro-max.jpg',
    imageAlt: 'Apple iPhone 18 Pro Max',
    secondaryImage: './assets/macbook-spaceblack.jpg',
    secondaryAlt: 'Apple MacBook Pro M4'
  },
  {
    id: 'slide-ps5',
    route: '#/gaming',
    title: 'PlayStation 5 Slim & DualSense Gaming',
    subtitle: '1TB Ultra-Fast SSD Consoles, PS4 Pro & Authentic Sony Controllers ready for pickup or delivery.',
    cta: 'Explore Gaming',
    themeClass: 'slide-cobalt',
    image: './assets/ps5-slim-photo.jpg',
    imageAlt: 'Sony PlayStation 5 Slim Console',
    secondaryImage: './assets/gaming-controller.jpg',
    secondaryAlt: 'DualSense Wireless Controller'
  },
  {
    id: 'slide-ipads',
    route: '#/ipads',
    title: 'Apple iPad Pro M4 & iPad Air M3',
    subtitle: 'Ultra Retina OLED brilliance and Apple M-Series speed for study, creative work & entertainment.',
    cta: 'Shop iPads',
    themeClass: 'slide-indigo',
    image: './assets/ipad-pro.jpg',
    imageAlt: 'Apple iPad Pro M4',
    secondaryImage: './assets/ipad-air.jpg',
    secondaryAlt: 'Apple iPad Air M3'
  },
  {
    id: 'slide-laptops',
    route: '#/laptops',
    title: 'MacBook M4, HP EliteBook & Dell Latitude',
    subtitle: 'Creator powerhouses and clean business laptops tested thoroughly at our Tetlow Road Owerri shops.',
    cta: 'Shop Laptops',
    themeClass: 'slide-slate',
    image: './assets/macbook-pro.jpg',
    imageAlt: 'Apple MacBook Air M3',
    secondaryImage: './assets/dell-latitude-7430.jpg',
    secondaryAlt: 'Dell Latitude 7430'
  },
  {
    id: 'slide-android',
    route: '#/smartphones',
    title: 'Samsung Galaxy Ultra & Google Pixel',
    subtitle: '200MP Titanium flagships, Google Pixel AI cameras, AirPods Pro & 65W GaN fast chargers.',
    cta: 'Shop Android',
    themeClass: 'slide-teal',
    image: './assets/samsung-s25-ultra.jpg',
    imageAlt: 'Samsung Galaxy S25 Ultra',
    secondaryImage: './assets/google-pixel-8-pro.jpg',
    secondaryAlt: 'Google Pixel 8 Pro'
  }
];

/* Official Brand Directory Metadata (13 Authentic Tech Brands) */
window.ZUBBY_BRANDS = [
  { name: 'Apple', tagline: 'iPhones, MacBooks, iPads & AirPods', image: './assets/iphone-18-pro-max.jpg' },
  { name: 'Samsung', tagline: 'Galaxy Ultra, Z Flip & A-Series', image: './assets/samsung-s25-ultra.jpg' },
  { name: 'Google', tagline: 'Google Pixel AI Flagships', image: './assets/google-pixel-8-pro.jpg' },
  { name: 'HP', tagline: 'EliteBook, Spectre x360 & Pavilion', image: './assets/hp-pavilion-15.jpg' },
  { name: 'Dell', tagline: 'XPS & Latitude Business Laptops', image: './assets/dell-latitude-5420.jpg' },
  { name: 'Lenovo', tagline: 'ThinkPad X1 & 300e 2-in-1 Laptops', image: './assets/lenovo-thinkpad.jpg' },
  { name: 'ASUS', tagline: 'ROG Zephyrus RTX Gaming Laptops', image: './assets/asus-rog-gaming.jpg' },
  { name: 'Xiaomi', tagline: 'Redmi Note 5G & Redmi Pad Tablets', image: './assets/redmi-note-14-pro.jpg' },
  { name: 'Tecno', tagline: 'Spark Series Everyday Smartphones', image: './assets/tecno-spark-50.jpg' },
  { name: 'Infinix', tagline: 'Smart HD Big-Battery Phones', image: './assets/infinix-smart-20.jpg' },
  { name: 'Sony', tagline: 'PlayStation 5, PS4 Pro & ANC Audio', image: './assets/ps5-slim-photo.jpg' },
  { name: 'Oraimo', tagline: 'FreePods ANC & 65W GaN Chargers', image: './assets/oraimo-freepods-photo.jpg' },
  { name: 'itel', tagline: 'BudsAce Wireless Audio Essentials', image: './assets/itel-budsace-photo.jpg' }
];

/* Default Verified Customer Reviews (merged cleanly with user-submitted reviews in localStorage) */
window.ZUBBY_DEFAULT_REVIEWS = [
  {
    id: 'rev-seed-1',
    targetId: 'store',
    name: 'Emeka Nwosu',
    rating: 5,
    comment: 'Walked into their No. 1 Tetlow Road shop in Owerri and picked up an iPhone 15 Pro Max. Battery health and Face ID were 100% clean as promised.',
    date: 'Dec 12, 2026'
  },
  {
    id: 'rev-seed-2',
    targetId: 'store',
    name: 'Adaeze Okoro',
    rating: 5,
    comment: 'Bought my Dell Latitude 7430 for remote work and got a free checkup right at the store. Super reliable team and fast WhatsApp replies.',
    date: 'Dec 15, 2026'
  },
  {
    id: 'rev-seed-3',
    targetId: 'store',
    name: 'Chukwudi Ibe',
    rating: 5,
    comment: 'Ordered PS5 Slim with extra DualSense pad. Same-day delivery in Owerri and I inspected everything before paying on delivery.',
    date: 'Dec 18, 2026'
  },
  {
    id: 'rev-seed-4',
    targetId: 'iphone-18-pro-max',
    name: 'Uchechi Opara',
    rating: 5,
    comment: 'Sealed authentic unit with crisp display and great camera quality. Zubby Teck delivered right on schedule.',
    date: 'Dec 17, 2026'
  }
];

/**
 * Dynamic variant pricing engine: recalculates live by Storage & Condition
 */
window.getVariantPricing = function getVariantPricing(product, storage, condition) {
  const base = product.price;
  const storageDelta = (product.storageDelta && product.storageDelta[storage]) || 0;
  let price = base + storageDelta;

  if (product.conditions && product.conditions.includes('Brand New') && product.conditions.includes('UK Used')) {
    const defaultCond = product.defaultCondition || 'Brand New';
    if (defaultCond === 'Brand New' && condition === 'UK Used') {
      price = Math.round((price * (product.ukUsedFactor || 0.78)) / 5000) * 5000;
    } else if (defaultCond === 'UK Used' && condition === 'Brand New') {
      price = Math.round((price * (product.brandNewFactor || 1.32)) / 5000) * 5000;
    }
  }

  let originalPrice = product.originalPrice ? product.originalPrice + storageDelta : null;
  if (originalPrice && product.defaultCondition === 'Brand New' && condition === 'UK Used') {
    originalPrice = Math.round((originalPrice * (product.ukUsedFactor || 0.78)) / 5000) * 5000;
  } else if (originalPrice && product.defaultCondition === 'UK Used' && condition === 'Brand New') {
    originalPrice = Math.round((originalPrice * (product.brandNewFactor || 1.32)) / 5000) * 5000;
  }

  const discountPct =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  return { price, originalPrice, discountPct };
};

window.getColorVisual = function getColorVisual(product, color) {
  const img = (product.colorImages && product.colorImages[color]) || product.image;
  const filter = (product.colorFilters && product.colorFilters[color]) || 'none';
  return { img, filter };
};

window.ZUBBY_PRODUCTS = [
  /* ======================= 1. IPHONES (11 Unique Models / 11 Unique Photos) ======================= */
  {
    id: 'iphone-18-pro-max',
    name: 'Apple iPhone 18 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Midnight Titanium',
    price: 2150000,
    originalPrice: 2290000,
    rating: 5.0,
    reviews: 31,
    badge: 'New',
    badgeType: 'hot',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 220000, '1TB': 460000 },
    colors: ['Midnight Titanium', 'Pearl White', 'Cosmic Orange'],
    colorImages: {
      'Midnight Titanium': './assets/iphone-18-pro-max.jpg',
      'Pearl White': './assets/iphone-17-silver.jpg',
      'Cosmic Orange': './assets/iphone-17-orange.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.82,
    image: './assets/iphone-18-pro-max.jpg',
    specs: {
      Display: '6.9" Super Retina XDR 120Hz ProMotion',
      Chip: 'Next-Gen Apple Pro Silicon',
      Camera: '48MP Triple Pro Fusion Camera System',
      Network: '5G Factory Unlocked (All Nigerian Networks)',
      Warranty: '12 Months Verified Store Warranty'
    },
    description: 'Deep Midnight Titanium flagship with Apple wide Pro camera plateau, smooth 120Hz ProMotion OLED display, and factory-unlocked 5G.'
  },
  {
    id: 'iphone-17-pro-max',
    name: 'Apple iPhone 17 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Cosmic Orange',
    price: 1845000,
    originalPrice: 1980000,
    rating: 4.9,
    reviews: 41,
    badge: 'Popular',
    badgeType: 'hot',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 210000, '1TB': 440000 },
    colors: ['Cosmic Orange', 'Pearl White', 'Midnight Titanium'],
    colorImages: {
      'Cosmic Orange': './assets/iphone-17-orange.jpg',
      'Pearl White': './assets/iphone-17-silver.jpg',
      'Midnight Titanium': './assets/iphone-18-pro-max.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.80,
    image: './assets/iphone-17-orange.jpg',
    specs: {
      Display: '6.9" Super Retina XDR OLED 120Hz',
      Chip: 'Apple A19 Pro Chip',
      Camera: '48MP Triple Pro Telephoto & Spatial Video',
      Network: '5G Factory Unlocked (eSIM + Nano-SIM)',
      Warranty: '12 Months Official & Store Warranty'
    },
    description: 'Iconic Cosmic Orange iPhone 17 Pro Max delivering pro-grade photography, 120Hz ProMotion display, and fast USB-C transfers.'
  },
  {
    id: 'iphone-17-pro',
    name: 'Apple iPhone 17 Pro',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Pearl White Titanium',
    price: 1802000,
    originalPrice: 1920000,
    rating: 4.9,
    reviews: 24,
    badge: 'New',
    badgeType: 'blue',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 190000, '1TB': 390000 },
    colors: ['Pearl White', 'Cosmic Orange', 'Midnight Titanium'],
    colorImages: {
      'Pearl White': './assets/iphone-17-silver.jpg',
      'Cosmic Orange': './assets/iphone-17-orange.jpg',
      'Midnight Titanium': './assets/iphone-18-pro-max.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.80,
    image: './assets/iphone-17-silver.jpg',
    specs: {
      Display: '6.3" Super Retina XDR 120Hz ProMotion',
      Chip: 'Apple A19 Pro Chip',
      Camera: '48MP Main + 48MP Ultra Wide + 5x Telephoto',
      Network: '5G Factory Unlocked',
      Warranty: '12 Months Store Warranty'
    },
    description: 'Compact Pro power in Pearl White Titanium with crisp 6.3-inch ProMotion display and flagship camera versatility.'
  },
  {
    id: 'iphone-17-air',
    name: 'Apple iPhone 17 Air',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Starlight Silver • Ultra-Thin',
    price: 1248000,
    originalPrice: 1360000,
    rating: 4.9,
    reviews: 27,
    badge: 'New',
    badgeType: 'blue',
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 180000 },
    colors: ['Starlight Silver', 'Midnight Titanium'],
    colorImages: {
      'Starlight Silver': './assets/iphone-17-air.jpg',
      'Midnight Titanium': './assets/iphone-18-pro-max.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.80,
    image: './assets/iphone-17-air.jpg',
    specs: {
      Display: '6.6" Super Retina XDR 120Hz OLED',
      Design: 'Ultra-Thin Titanium Frame (5.6mm Slim)',
      Chip: 'Apple A19 Chip',
      Camera: '48MP Fusion Camera System',
      Network: '5G Factory Unlocked'
    },
    description: 'Apple’s slimmest iPhone ever in Starlight Silver — featherlight titanium build with flagship A19 speed and all-day battery.'
  },
  {
    id: 'iphone-16-standard',
    name: 'Apple iPhone 16',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Ultramarine Blue • A18',
    price: 1046000,
    originalPrice: 1145000,
    rating: 4.9,
    reviews: 44,
    badge: 'Popular',
    badgeType: 'blue',
    storages: ['128GB', '256GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 125000 },
    colors: ['Ultramarine Blue', 'Natural Titanium'],
    colorImages: {
      'Ultramarine Blue': './assets/iphone-16-blue.jpg',
      'Natural Titanium': './assets/iphone-16-pro.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.79,
    image: './assets/iphone-16-blue.jpg',
    specs: {
      Display: '6.1" Super Retina XDR Dynamic Island',
      Chip: 'Apple A18 Chip (8GB RAM)',
      Camera: '48MP Vertical Dual Fusion + Camera Control',
      Port: 'USB-C Fast Charging + MagSafe',
      Network: '5G Factory Unlocked'
    },
    description: 'Vibrant Ultramarine Blue iPhone 16 featuring Apple A18 speed, Camera Control button, and sharp spatial video capture.'
  },
  {
    id: 'iphone-16-pro-max',
    name: 'Apple iPhone 16 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Natural Titanium',
    price: 1483000,
    originalPrice: 1600000,
    rating: 4.9,
    reviews: 53,
    badge: 'Popular',
    badgeType: 'blue',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 185000, '1TB': 375000 },
    colors: ['Natural Titanium', 'Space Black', 'Blue Titanium'],
    colorImages: {
      'Natural Titanium': './assets/iphone-16-pro.jpg',
      'Space Black': './assets/iphone-black.jpg',
      'Blue Titanium': './assets/iphone-15-pro-max.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    image: './assets/iphone-16-pro.jpg',
    specs: {
      Display: '6.9" Super Retina XDR 120Hz',
      Chip: 'Apple A18 Pro Chip',
      Camera: '48MP Fusion + Dedicated Camera Control',
      Battery: 'Up to 33 hrs Video Playback',
      Network: '5G Factory Unlocked'
    },
    description: 'Grade-5 Natural Titanium chassis with dedicated Camera Control button, 4K 120fps Dolby Vision, and industry-leading battery life.'
  },
  {
    id: 'iphone-15-pro-max',
    name: 'Apple iPhone 15 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Blue Titanium',
    price: 1220000,
    originalPrice: 1340000,
    rating: 4.8,
    reviews: 67,
    badge: 'Top Seller',
    badgeType: 'dark',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 160000, '1TB': 320000 },
    colors: ['Blue Titanium', 'Natural Titanium', 'Space Black'],
    colorImages: {
      'Blue Titanium': './assets/iphone-15-pro-max.jpg',
      'Natural Titanium': './assets/iphone-16-pro.jpg',
      'Space Black': './assets/iphone-black.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.24,
    image: './assets/iphone-15-pro-max.jpg',
    specs: {
      Display: '6.7" Super Retina XDR 120Hz Dynamic Island',
      Chip: 'Apple A17 Pro (3nm)',
      Camera: '48MP Main + 5x Tetraprism Optical Zoom',
      Port: 'USB-C 10Gb/s + Action Button',
      Condition: 'Clean Grade-A UK Used or Brand New Sealed'
    },
    description: 'Brushed Blue Titanium build with USB-C, customizable Action Button, and 5x optical telephoto zoom tested for 100% Face ID and battery health.'
  },
  {
    id: 'iphone-14-pro-max',
    name: 'Apple iPhone 14 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Space Black',
    price: 865000,
    originalPrice: 940000,
    rating: 4.8,
    reviews: 59,
    badge: 'UK Used',
    badgeType: 'dark',
    storages: ['128GB', '256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '128GB': -75000, '256GB': 0, '512GB': 125000 },
    colors: ['Space Black', 'Deep Purple'],
    colorImages: {
      'Space Black': './assets/iphone-black.jpg',
      'Deep Purple': './assets/iphone-14-purple.jpg'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.28,
    image: './assets/iphone-black.jpg',
    specs: {
      Display: '6.7" Always-On Super Retina XDR 120Hz',
      Chip: 'Apple A16 Bionic',
      Camera: '48MP ProRAW Triple Camera System',
      Security: '100% Working Face ID & True Tone',
      Network: '5G Factory Unlocked'
    },
    description: 'Matte Space Black stainless steel flagship with Dynamic Island, 48MP main sensor, and 6.7-inch display — verified clean UK Used.'
  },
  {
    id: 'iphone-14-pro',
    name: 'Apple iPhone 14 Pro',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Deep Purple',
    price: 746000,
    originalPrice: 810000,
    rating: 4.8,
    reviews: 48,
    badge: 'Popular',
    badgeType: 'hot',
    storages: ['128GB', '256GB', '512GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 75000, '512GB': 160000 },
    colors: ['Deep Purple', 'Space Black'],
    colorImages: {
      'Deep Purple': './assets/iphone-14-purple.jpg',
      'Space Black': './assets/iphone-black.jpg'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.28,
    image: './assets/iphone-14-purple.jpg',
    specs: {
      Display: '6.1" Super Retina XDR 120Hz Dynamic Island',
      Chip: 'Apple A16 Bionic',
      Camera: '48MP Main + Telephoto + Ultra Wide',
      Network: '5G Factory Unlocked',
      Inspection: 'Full Diagnostics & Battery Checked'
    },
    description: 'Signature Deep Purple iPhone 14 Pro with smooth 120Hz display, Dynamic Island, and crisp 48MP portraits.'
  },
  {
    id: 'iphone-13-pro',
    name: 'Apple iPhone 13 Pro',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Sierra Blue',
    price: 572000,
    originalPrice: 635000,
    rating: 4.8,
    reviews: 62,
    badge: 'Popular',
    badgeType: 'blue',
    storages: ['128GB', '256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '128GB': -45000, '256GB': 0, '512GB': 110000 },
    colors: ['Sierra Blue', 'Space Black'],
    colorImages: {
      'Sierra Blue': './assets/iphone-13-blue.jpg',
      'Space Black': './assets/iphone-black.jpg'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.30,
    image: './assets/iphone-13-blue.jpg',
    specs: {
      Display: '6.1" ProMotion 120Hz OLED',
      Chip: 'Apple A15 Bionic (5-core GPU)',
      Camera: 'Triple 12MP Pro System w/ Macro Mode',
      Network: '5G Factory Unlocked',
      Inspection: 'Clean Original Parts • No Repairs'
    },
    description: 'Fan-favorite Sierra Blue iPhone 13 Pro with 120Hz ProMotion screen, Cinematic video mode, and surgical-grade stainless steel frame.'
  },
  {
    id: 'iphone-12-pro-max',
    name: 'Apple iPhone 12 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Pacific Blue',
    price: 484000,
    originalPrice: 530000,
    rating: 4.7,
    reviews: 74,
    badge: 'Best Value',
    badgeType: 'hot',
    storages: ['128GB', '256GB', '512GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 55000, '512GB': 110000 },
    colors: ['Pacific Blue', 'Space Black'],
    colorImages: {
      'Pacific Blue': './assets/iphone-12-pro-max.jpg',
      'Space Black': './assets/iphone-black.jpg'
    },
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/iphone-12-pro-max.jpg',
    specs: {
      Display: '6.7" Super Retina XDR OLED',
      Chip: 'Apple A14 Bionic 5G',
      Camera: 'Triple 12MP Pro + LiDAR Scanner',
      Battery: 'Strong Battery Health Verified',
      Network: 'Factory Unlocked (All Sims)'
    },
    description: 'Big-screen Pacific Blue iPhone 12 Pro Max with LiDAR portrait camera, Ceramic Shield front, and dependable all-day performance.'
  },
  {
    id: 'iphone-12',
    name: 'Apple iPhone 12',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Midnight Black',
    price: 312000,
    originalPrice: 350000,
    rating: 4.7,
    reviews: 88,
    badge: 'Value',
    badgeType: 'blue',
    storages: ['64GB', '128GB', '256GB'],
    defaultStorage: '128GB',
    storageDelta: { '64GB': -30000, '128GB': 0, '256GB': 45000 },
    colors: ['Midnight Black'],
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/iphone-11-12-dual.jpg',
    specs: {
      Display: '6.1" Super Retina XDR OLED',
      Chip: 'Apple A14 Bionic 5G',
      Camera: 'Dual 12MP Wide & Ultra Wide (Night Mode)',
      Charging: 'MagSafe & Fast USB-C Lightning',
      Network: 'Factory Unlocked'
    },
    description: 'Flat-edge OLED iPhone 12 with 5G support, sharp dual cameras, and sleek lightweight design — thoroughly checked at Zubby Teck.'
  },
  {
    id: 'iphone-xs-max',
    name: 'Apple iPhone XS Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '64GB • Space Gray',
    price: 245000,
    originalPrice: 275000,
    rating: 4.6,
    reviews: 51,
    badge: 'Budget Pro',
    badgeType: 'dark',
    storages: ['64GB', '256GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '256GB': 38000 },
    colors: ['Space Gray'],
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/iphone-x-xs.jpg',
    specs: {
      Display: '6.5" Super Retina OLED',
      Chip: 'Apple A12 Bionic',
      Camera: 'Dual 12MP Telephoto + Wide',
      Security: 'Verified Face ID & True Tone',
      Network: 'Factory Unlocked 4G LTE'
    },
    description: 'Clean Grade-A iPhone XS Max featuring a vibrant 6.5-inch OLED display, stainless steel rails, and reliable everyday speed.'
  },

  /* ======================= 2. ANDROID & GOOGLE PIXEL (6 Unique Models / 6 Unique Photos) ======================= */
  {
    id: 'samsung-s25-ultra',
    name: 'Samsung Galaxy S25 Ultra',
    brand: 'Samsung',
    category: 'smartphones',
    subtitle: '256GB • Titanium Gray • S-Pen',
    price: 1350000,
    originalPrice: 1460000,
    rating: 5.0,
    reviews: 37,
    badge: 'New',
    badgeType: 'hot',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 185000, '1TB': 360000 },
    colors: ['Titanium Gray', 'Phantom Green'],
    colorImages: {
      'Titanium Gray': './assets/samsung-s25-ultra.jpg',
      'Phantom Green': './assets/samsung-s23-ultra.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.79,
    image: './assets/samsung-s25-ultra.jpg',
    specs: {
      Display: '6.9" Dynamic AMOLED 2X 120Hz Anti-Reflective',
      Processor: 'Snapdragon 8 Elite for Galaxy',
      Camera: '200MP Quad Camera + 100x Space Zoom',
      Stylus: 'Built-in S-Pen + Galaxy AI Suite',
      Battery: '5,000mAh w/ 45W Super Fast Charging'
    },
    description: 'Samsung’s ultimate 200MP Titanium flagship packed with built-in S-Pen, Snapdragon 8 Elite performance, and Galaxy AI tools.'
  },
  {
    id: 'google-pixel-8-pro',
    name: 'Google Pixel 8 Pro',
    brand: 'Google',
    category: 'smartphones',
    subtitle: '256GB • Bay Blue • Tensor G3',
    price: 627000,
    originalPrice: 685000,
    rating: 4.9,
    reviews: 38,
    badge: 'Google AI',
    badgeType: 'blue',
    storages: ['128GB', '256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '128GB': -45000, '256GB': 0, '512GB': 95000 },
    colors: ['Bay Blue'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.22,
    image: './assets/google-pixel-8-pro.jpg',
    specs: {
      Display: '6.7" Super Actua LTPO OLED 120Hz',
      Chip: 'Google Tensor G3 + Titan M2 Security',
      Camera: '50MP Main + 48MP 5x Telephoto + 48MP Ultrawide',
      Features: 'Magic Editor, Best Take & 7 Years Android Updates',
      Network: '5G Factory Unlocked (Dual SIM / eSIM)'
    },
    description: 'Signature Bay Blue Google Pixel 8 Pro featuring industry-leading computational photography, pure clean Android, and super-bright Actua display.'
  },
  {
    id: 'samsung-z-flip-6',
    name: 'Samsung Galaxy Z Flip 6',
    brand: 'Samsung',
    category: 'smartphones',
    subtitle: '256GB • Crafted Black Foldable',
    price: 960000,
    originalPrice: 1050000,
    rating: 4.8,
    reviews: 21,
    badge: 'Foldable',
    badgeType: 'blue',
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 130000 },
    colors: ['Crafted Black'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    image: './assets/galaxy-z-flip.jpg',
    specs: {
      Display: '6.7" Foldable Dynamic AMOLED 2X 120Hz',
      CoverScreen: '3.4" FlexWindow Super AMOLED',
      Processor: 'Snapdragon 8 Gen 3 • 12GB RAM',
      Camera: '50MP FlexCam Auto-Zoom',
      Durability: 'Armor Aluminum & IP48 Water Resistance'
    },
    description: 'Pocket-sized flagship foldable with upgraded 50MP FlexCam, crisp outer cover screen, and 12GB RAM multitasking.'
  },
  {
    id: 'samsung-s23-ultra',
    name: 'Samsung Galaxy S23 Ultra',
    brand: 'Samsung',
    category: 'smartphones',
    subtitle: '256GB • Phantom Green • S-Pen',
    price: 695000,
    originalPrice: 760000,
    rating: 4.9,
    reviews: 64,
    badge: 'Top Seller',
    badgeType: 'hot',
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 95000 },
    colors: ['Phantom Green', 'Titanium Gray'],
    colorImages: {
      'Phantom Green': './assets/samsung-s23-ultra.jpg',
      'Titanium Gray': './assets/samsung-s25-ultra.jpg'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.32,
    image: './assets/samsung-s23-ultra.jpg',
    specs: {
      Display: '6.8" QHD+ Dynamic AMOLED 2X 120Hz',
      Processor: 'Snapdragon 8 Gen 2 for Galaxy',
      Camera: '200MP Main + 10x Optical Periscope Zoom',
      Stylus: 'Integrated S-Pen Included',
      Battery: '5,000mAh All-Day Endurance'
    },
    description: '200MP Nightography zoom, integrated S-Pen productivity, and spotless Grade-A UK Used quality checked at Zubby Teck.'
  },
  {
    id: 'samsung-a55-5g',
    name: 'Samsung Galaxy A55 5G',
    brand: 'Samsung',
    category: 'smartphones',
    subtitle: '256GB • Awesome Iceblue',
    price: 415000,
    originalPrice: 455000,
    rating: 4.8,
    reviews: 44,
    badge: 'Popular',
    badgeType: 'blue',
    storages: ['128GB', '256GB'],
    defaultStorage: '256GB',
    storageDelta: { '128GB': -40000, '256GB': 0 },
    colors: ['Awesome Iceblue'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/samsung-a55.jpg',
    specs: {
      Display: '6.6" 120Hz Super AMOLED Gorilla Glass Victus+',
      Memory: '8GB RAM • Expandable microSD',
      Camera: '50MP OIS Triple Rear + 32MP Selfie',
      Build: 'Brushed Metal Frame • IP67 Water Resistant',
      Battery: '5,000mAh 2-Day Battery'
    },
    description: 'Metal-framed mid-range star in Awesome Iceblue with IP67 water resistance, OIS camera, and vibrant 120Hz AMOLED screen.'
  },
  {
    id: 'redmi-note-14-pro',
    name: 'Xiaomi Redmi Note 14 Pro 5G',
    brand: 'Xiaomi',
    category: 'smartphones',
    subtitle: '256GB • Midnight Aurora',
    price: 378000,
    originalPrice: 415000,
    rating: 4.8,
    reviews: 39,
    badge: '5G Value',
    badgeType: 'hot',
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 58000 },
    colors: ['Midnight Aurora'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/redmi-note-14-pro.jpg',
    specs: {
      Display: '6.67" 1.5K Curved AMOLED 120Hz',
      Memory: '8GB / 12GB RAM • 5G Dual SIM',
      Camera: '200MP Pro-Grade AI Camera w/ OIS',
      Battery: '5,110mAh + 45W Turbo Charger in Box',
      Protection: 'IP68 Dust & Water Resistant'
    },
    description: 'Curved 1.5K AMOLED display, 200MP OIS camera, and rapid 45W charging — crisp everyday Android performance.'
  },
  {
    id: 'tecno-spark-50',
    name: 'Tecno Spark 50 (128GB)',
    brand: 'Tecno',
    category: 'smartphones',
    subtitle: '128GB • Glitter Gold • 5000mAh',
    price: 247000,
    originalPrice: 278000,
    rating: 4.7,
    reviews: 52,
    badge: 'Best Value',
    badgeType: 'hot',
    storages: ['128GB', '256GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 38000 },
    colors: ['Glitter Gold'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/tecno-spark-50.jpg',
    specs: {
      Display: '6.67" 120Hz Hole-Punch HD+ Display',
      Memory: '4GB/8GB Extended RAM • 128GB Storage',
      Camera: '50MP Dual AI Rear Camera + Dual Flash Selfie',
      Battery: '5,000mAh All-Day Battery + Type-C Fast Charge',
      Warranty: '12 Months Official Carlcare Warranty'
    },
    description: 'Sleek Glitter Gold Tecno Spark 50 with smooth 120Hz display, big 5000mAh battery, and crisp everyday cameras.'
  },
  {
    id: 'infinix-smart-20',
    name: 'Infinix Smart 20 HD (64GB)',
    brand: 'Infinix',
    category: 'smartphones',
    subtitle: '64GB • Emerald Mint • 5000mAh',
    price: 165000,
    originalPrice: 188000,
    rating: 4.6,
    reviews: 47,
    badge: 'Budget Hit',
    badgeType: 'blue',
    storages: ['64GB', '128GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '128GB': 25000 },
    colors: ['Emerald Mint'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/infinix-smart-20.jpg',
    specs: {
      Display: '6.67" 90Hz Punch-Hole Vivid Screen',
      Memory: '64GB Storage • Expandable microSD',
      Battery: '5,000mAh Long-Lasting Battery + USB-C',
      Audio: 'DTS Boost Loud Stereo Sound',
      Condition: 'Brand New Sealed Retail Box'
    },
    description: 'Vibrant Emerald Mint Infinix Smart 20 HD built for students and everyday reliability with huge battery endurance.'
  },

  /* ======================= 3. MACBOOKS & LAPTOPS (8 Unique Models / 8 Unique Photos) ======================= */
  {
    id: 'macbook-pro-m4',
    name: 'Apple MacBook Pro M4 (14-inch)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '16GB RAM • 512GB SSD • Space Black',
    price: 2350000,
    originalPrice: 2520000,
    rating: 5.0,
    reviews: 27,
    badge: 'New',
    badgeType: 'hot',
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 340000 },
    colors: ['Space Black', 'Silver'],
    colorImages: {
      'Space Black': './assets/macbook-spaceblack.jpg',
      Silver: './assets/macbook-pro.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.82,
    image: './assets/macbook-spaceblack.jpg',
    specs: {
      Display: '14.2" Liquid Retina XDR 120Hz ProMotion',
      Chip: 'Apple M4 (10-Core CPU, 10-Core GPU)',
      Memory: '16GB Unified Memory • 512GB NVMe SSD',
      Ports: 'MagSafe 3, 3x Thunderbolt 4, HDMI, SDXC',
      Battery: 'Up to 24 Hours Battery Life'
    },
    description: 'Built for video editors, engineers, and power creators in anodized Space Black with blazing M4 silicon and 24-hour battery.'
  },
  {
    id: 'macbook-air-m3',
    name: 'Apple MacBook Air M3 (13-inch)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '16GB RAM • 256GB SSD • Silver',
    price: 1520000,
    originalPrice: 1660000,
    rating: 4.9,
    reviews: 46,
    badge: 'Popular',
    badgeType: 'blue',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 220000, '1TB': 440000 },
    colors: ['Silver', 'Space Black'],
    colorImages: {
      Silver: './assets/macbook-pro.jpg',
      'Space Black': './assets/macbook-spaceblack.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.79,
    image: './assets/macbook-pro.jpg',
    specs: {
      Display: '13.6" Liquid Retina Display (500 nits)',
      Chip: 'Apple M3 8-Core Silicon (Fanless Silent)',
      Memory: '16GB Unified RAM • Fast SSD',
      Weight: 'Ultra-thin 1.24 kg Aluminum Body',
      Battery: 'Up to 18 Hours Battery Life'
    },
    description: 'Featherlight silent powerhouse with MagSafe charging, Touch ID, and effortless all-day battery for students and professionals.'
  },
  {
    id: 'asus-rog-zephyrus',
    name: 'ASUS ROG Zephyrus G16 Gaming Laptop',
    brand: 'ASUS',
    category: 'laptops',
    subtitle: '16GB RAM • 1TB SSD • RTX 4070',
    price: 1950000,
    originalPrice: 2120000,
    rating: 4.9,
    reviews: 19,
    badge: 'RTX Gaming',
    badgeType: 'hot',
    storages: ['512GB', '1TB'],
    defaultStorage: '1TB',
    storageDelta: { '512GB': -140000, '1TB': 0 },
    colors: ['Eclipse Gray'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    image: './assets/asus-rog-gaming.jpg',
    specs: {
      Display: '16" 2.5K 240Hz ROG Nebula OLED Display',
      Processor: 'Intel Core Ultra 9 / Core i9 Series',
      Graphics: 'NVIDIA GeForce RTX 4070 8GB Dedicated',
      Memory: '16GB LPDDR5X • 1TB PCIe 4.0 SSD',
      Cooling: 'Tri-Fan Liquid Metal Thermal Architecture'
    },
    description: 'Ultra-slim CNC aluminum gaming and 3D rendering monster featuring 240Hz OLED screen and dedicated NVIDIA RTX graphics.'
  },
  {
    id: 'hp-spectre-x360',
    name: 'HP Spectre x360 14 OLED Touch',
    brand: 'HP',
    category: 'laptops',
    subtitle: '16GB RAM • 512GB SSD • 2-in-1',
    price: 1480000,
    originalPrice: 1590000,
    rating: 4.9,
    reviews: 23,
    badge: '2-in-1 OLED',
    badgeType: 'blue',
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 180000 },
    colors: ['Nightfall Black'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.76,
    image: './assets/hp-spectre.jpg',
    specs: {
      Display: '14" 2.8K 120Hz OLED Touchscreen (360° Hinge)',
      Processor: 'Intel Core Ultra 7 / Core i7 Evo',
      Memory: '16GB RAM • 512GB NVMe SSD',
      Audio: 'Poly Studio Quad Speakers + 9MP IR Camera',
      Stylus: 'HP Rechargeable MPP2.0 Tilt Pen Included'
    },
    description: 'Executive gem-cut 2-in-1 convertible with dazzling OLED touchscreen, 360-degree tablet hinge, and premium Nightfall finish.'
  },
  {
    id: 'dell-xps-13',
    name: 'Dell XPS 13 Plus (Core i7)',
    brand: 'Dell',
    category: 'laptops',
    subtitle: '16GB RAM • 512GB SSD • Platinum',
    price: 1390000,
    originalPrice: 1495000,
    rating: 4.8,
    reviews: 22,
    badge: 'Executive',
    badgeType: 'dark',
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 160000 },
    colors: ['Platinum Silver'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.75,
    image: './assets/dell-xps.jpg',
    specs: {
      Display: '13.4" InfinityEdge 3.5K OLED Touch',
      Processor: 'Intel Core i7 13th Gen / Ultra 7',
      Memory: '16GB LPDDR5 • 512GB Gen4 SSD',
      Design: 'Machined Aluminum + Seamless Glass Touchpad',
      OS: 'Windows 11 Pro Activated'
    },
    description: 'Borderless InfinityEdge ultrabook sculpted from CNC aluminum — razor-thin, fast, and built for executives and developers.'
  },
  {
    id: 'lenovo-thinkpad-x1',
    name: 'Lenovo ThinkPad X1 Carbon Gen 11',
    brand: 'Lenovo',
    category: 'laptops',
    subtitle: '16GB RAM • 512GB SSD • Carbon Black',
    price: 720000,
    originalPrice: 795000,
    rating: 4.9,
    reviews: 35,
    badge: 'Business Pro',
    badgeType: 'dark',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '256GB': -65000, '512GB': 0, '1TB': 115000 },
    colors: ['Carbon Black'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.48,
    image: './assets/lenovo-thinkpad.jpg',
    specs: {
      Display: '14" Anti-Glare FHD+ IPS (100% sRGB)',
      Processor: 'Intel Core i7 vPro',
      Memory: '16GB RAM • 512GB NVMe SSD',
      Keyboard: 'Legendary Backlit Spill-Resistant ThinkPad Keyboard',
      Build: 'MIL-STD-810H Carbon Fiber Chassis (1.12 kg)'
    },
    description: 'Ultralight carbon-fiber ThinkPad trusted by software engineers and business leaders worldwide — tested Grade-A clean.'
  },
  {
    id: 'dell-latitude-7430',
    name: 'Dell Latitude 7430 FHD Laptop',
    brand: 'Dell',
    category: 'laptops',
    subtitle: '16GB RAM • 256GB SSD • Core i5/i7',
    price: 494000,
    originalPrice: 545000,
    rating: 4.8,
    reviews: 54,
    badge: 'Top Value',
    badgeType: 'hot',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 55000, '1TB': 120000 },
    colors: ['Carbon Gray'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.45,
    image: './assets/dell-latitude-7430.jpg',
    specs: {
      Display: '14" Full HD Anti-Glare IPS',
      Processor: 'Intel Core i5 / i7 12th Gen vPro',
      Memory: '16GB RAM • Fast NVMe SSD',
      Ports: '2x Thunderbolt 4 USB-C, HDMI 2.0, USB-A',
      Extras: 'Backlit Keyboard + Original USB-C Charger'
    },
    description: 'Sleek 12th-Gen Dell Latitude 7430 in Carbon Gray — fast boot times, strong battery life, and ideal for office, coding, and school.'
  },
  {
    id: 'hp-elitebook-840',
    name: 'HP EliteBook 840 G8 (Core i7)',
    brand: 'HP',
    category: 'laptops',
    subtitle: '16GB RAM • 512GB SSD • Silver',
    price: 465000,
    originalPrice: 515000,
    rating: 4.8,
    reviews: 61,
    badge: 'Best Value',
    badgeType: 'blue',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '256GB': -45000, '512GB': 0, '1TB': 95000 },
    colors: ['Natural Silver'],
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/hp-elitebook-silver.jpg',
    specs: {
      Display: '14" Full HD BrightView / Anti-Glare IPS',
      Processor: 'Intel Core i7 11th Gen (4.7GHz Turbo)',
      Memory: '16GB DDR4 RAM • 512GB NVMe SSD',
      Audio: 'Bang & Olufsen Dual Stereo Speakers',
      Extras: 'Backlit Keyboard + Fingerprint Reader + Charger'
    },
    description: 'Clean silver aluminum HP EliteBook 840 G8 with Bang & Olufsen audio, backlit keyboard, and verified strong battery health.'
  },
  {
    id: 'hp-pavilion-15',
    name: 'HP Pavilion 15 Core i5 (512GB SSD)',
    brand: 'HP',
    category: 'laptops',
    subtitle: '8GB RAM • 512GB SSD • 15.6" FHD',
    price: 920000,
    originalPrice: 998000,
    rating: 4.8,
    reviews: 33,
    badge: 'Popular',
    badgeType: 'blue',
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 95000 },
    colors: ['Natural Silver'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.72,
    image: './assets/hp-pavilion-15.jpg',
    specs: {
      Display: '15.6" Full HD Micro-Edge Anti-Glare',
      Processor: 'Intel Core i5 Quad-Core / 12th Gen',
      Memory: '8GB / 16GB DDR4 • 512GB NVMe SSD',
      Keyboard: 'Full-Size Keyboard with Numeric Keypad',
      OS: 'Windows 11 Home Activated'
    },
    description: 'Dependable 15.6-inch HP Pavilion 15 with full numeric keypad, slim bezels, and fast SSD boot times for office and study.'
  },
  {
    id: 'hp-elitebook-x360',
    name: 'HP EliteBook x360 1030 G8 (Core i7)',
    brand: 'HP',
    category: 'laptops',
    subtitle: '16GB RAM • 512GB SSD • 360° Touch',
    price: 580000,
    originalPrice: 645000,
    rating: 4.9,
    reviews: 39,
    badge: '360° Touch',
    badgeType: 'hot',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '256GB': -50000, '512GB': 0, '1TB': 95000 },
    colors: ['CNC Silver'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.48,
    image: './assets/hp-elitebook-x360.jpg',
    specs: {
      Display: '13.3" FHD 360° Flip Touchscreen (Corning Gorilla Glass)',
      Processor: 'Intel Core i7 11th Gen vPro',
      Memory: '16GB RAM • 512GB Fast NVMe SSD',
      Security: 'Face ID IR Camera + Fingerprint Sensor',
      Extras: 'Backlit Keyboard + Original USB-C Charger'
    },
    description: 'Premium CNC aluminum 2-in-1 convertible EliteBook x360 — folds cleanly into tablet or tent mode for presentations and creative work.'
  },
  {
    id: 'dell-latitude-5420',
    name: 'Dell Latitude 5420 Core i5 (16GB/512GB)',
    brand: 'Dell',
    category: 'laptops',
    subtitle: '16GB RAM • 512GB SSD • 14" FHD',
    price: 495000,
    originalPrice: 552000,
    rating: 4.8,
    reviews: 57,
    badge: 'Best Seller',
    badgeType: 'hot',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '256GB': -45000, '512GB': 0, '1TB': 95000 },
    colors: ['Titanium Silver'],
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/dell-latitude-5420.jpg',
    specs: {
      Display: '14" Full HD Anti-Glare IPS Display',
      Processor: 'Intel Core i5 11th Gen (Quad-Core)',
      Memory: '16GB DDR4 RAM • 512GB PCIe NVMe SSD',
      Ports: '2x Thunderbolt 4 USB-C, HDMI, RJ-45 Ethernet',
      Extras: 'Backlit Keyboard + Verified Strong Battery'
    },
    description: 'Rock-solid Titanium Silver Dell Latitude 5420 packed with 16GB RAM and 512GB SSD — built for coding, accounting, and heavy multitasking.'
  },
  {
    id: 'lenovo-300e-2in1',
    name: 'Lenovo 300e 2-in-1 Touch Student Laptop',
    brand: 'Lenovo',
    category: 'laptops',
    subtitle: '4GB RAM • 64GB SSD • 11.6" Touch',
    price: 330000,
    originalPrice: 375000,
    rating: 4.7,
    reviews: 28,
    badge: 'Student Deal',
    badgeType: 'blue',
    storages: ['64GB', '128GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '128GB': 35000 },
    colors: ['Matte Black'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.72,
    image: './assets/lenovo-300e.jpg',
    specs: {
      Display: '11.6" HD IPS 360° Touchscreen',
      Processor: 'Intel Celeron N4120 Quad-Core',
      Memory: '4GB RAM • 64GB/128GB Flash SSD',
      Durability: 'Rugged Spill-Resistant School & Travel Build',
      OS: 'Windows 10 / 11 Pro Ready'
    },
    description: 'Compact rugged 2-in-1 touchscreen laptop tailored for students, online classes, documents, and everyday browsing.'
  },

  /* ======================= 4. IPADS (2 Unique Models / 2 Unique Photos) ======================= */
  {
    id: 'ipad-pro-m4',
    name: 'Apple iPad Pro M4 (13-inch)',
    brand: 'Apple',
    category: 'ipads',
    subtitle: '256GB • Space Black • Tandem OLED',
    price: 1380000,
    originalPrice: 1490000,
    rating: 5.0,
    reviews: 26,
    badge: 'M4 OLED',
    badgeType: 'hot',
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 210000, '1TB': 450000 },
    colors: ['Space Black', 'Starlight Silver'],
    colorImages: {
      'Space Black': './assets/ipad-pro.jpg',
      'Starlight Silver': './assets/ipad-air.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.80,
    image: './assets/ipad-pro.jpg',
    specs: {
      Display: '13" Ultra Retina XDR Tandem OLED 120Hz',
      Chip: 'Apple M4 Chip',
      Thickness: 'Ultra-thin 5.1mm Aluminum Design',
      Connectivity: 'Wi-Fi 6E + Thunderbolt / USB 4',
      Support: 'Apple Pencil Pro & Magic Keyboard Ready'
    },
    description: 'Apple’s thinnest, most powerful iPad ever with Tandem OLED brilliance and desktop-class M4 performance.'
  },
  {
    id: 'ipad-air-m3',
    name: 'Apple iPad Air M3 (11-inch)',
    brand: 'Apple',
    category: 'ipads',
    subtitle: '128GB • Starlight Blue',
    price: 780000,
    originalPrice: 845000,
    rating: 4.9,
    reviews: 33,
    badge: 'Popular',
    badgeType: 'blue',
    storages: ['128GB', '256GB', '512GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 125000, '512GB': 250000 },
    colors: ['Starlight Blue', 'Space Black'],
    colorImages: {
      'Starlight Blue': './assets/ipad-air.jpg',
      'Space Black': './assets/ipad-pro.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.79,
    image: './assets/ipad-air.jpg',
    specs: {
      Display: '11" Liquid Retina Display (True Tone, P3)',
      Chip: 'Apple M3 8-Core Chip',
      Camera: '12MP Landscape Center Stage + 12MP Back',
      Security: 'Touch ID in Top Button',
      Support: 'Apple Pencil Pro Compatible'
    },
    description: 'Fast, lightweight M3 iPad Air ideal for students, digital artists, remote work, and crystal-clear entertainment.'
  },
  {
    id: 'redmi-pad-2',
    name: 'Xiaomi Redmi Pad 2 (9.7" 4G Tablet)',
    brand: 'Xiaomi',
    category: 'ipads',
    subtitle: '64GB • Graphite Gray • Folio Cover',
    price: 283000,
    originalPrice: 318000,
    rating: 4.8,
    reviews: 31,
    badge: '4G + Cover',
    badgeType: 'blue',
    storages: ['64GB', '128GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '128GB': 45000 },
    colors: ['Graphite Gray'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/redmi-pad-2.jpg',
    specs: {
      Display: '9.7" Eye-Care Vivid Full HD Screen',
      Connectivity: '4G LTE SIM Slot + Dual-Band Wi-Fi',
      Battery: '7,600mAh Marathon Battery',
      Included: 'Protective Folio Stand Cover Included',
      Audio: 'Quad Dolby Stereo Speakers'
    },
    description: 'Sleek metal-body Xiaomi Redmi Pad 2 with 4G SIM support, protective folio cover, and 7,600mAh battery for study and streaming.'
  },

  /* ======================= 5. PLAYSTATION & GAMING (3 Unique Models / 3 Unique Photos) ======================= */
  {
    id: 'ps5-slim-1tb',
    name: 'Sony PlayStation 5 Slim (1TB Disc)',
    brand: 'Sony',
    category: 'gaming',
    subtitle: '1TB SSD • 4K 120Hz • 1 DualSense Pad',
    price: 815000,
    originalPrice: 875000,
    rating: 5.0,
    reviews: 57,
    badge: 'Popular',
    badgeType: 'hot',
    storages: ['1TB'],
    defaultStorage: '1TB',
    colors: ['Glacier White'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.80,
    image: './assets/ps5-slim-photo.jpg',
    specs: {
      Storage: '1TB Custom Ultra-High Speed NVMe SSD',
      Video: 'Up to 4K 120fps • Ray Tracing • HDR10',
      Edition: 'Disc Edition (4K UHD Blu-ray Drive)',
      Included: '1x Original DualSense Controller + HDMI 2.1 Cable',
      Warranty: 'Verified Store Warranty'
    },
    description: 'Slimmer next-gen PlayStation 5 Disc Edition with 1TB storage, haptic DualSense immersion, and lightning-fast game loading.'
  },
  {
    id: 'ps4-pro-1tb',
    name: 'Sony PlayStation 4 Pro (1TB)',
    brand: 'Sony',
    category: 'gaming',
    subtitle: '1TB HDD • 4K Gaming • DualShock 4',
    price: 310000,
    originalPrice: 345000,
    rating: 4.8,
    reviews: 43,
    badge: 'UK Used',
    badgeType: 'dark',
    storages: ['1TB'],
    defaultStorage: '1TB',
    colors: ['Jet Black'],
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/ps4-pro-photo.jpg',
    specs: {
      Storage: '1TB Internal Hard Drive',
      Output: 'Dynamic 4K Gaming & HDR Support',
      Included: '1x DualShock 4 Wireless Controller + Cables',
      Testing: 'Quiet Fan & Disc Drive Verified',
      Pickup: 'Ready for In-Store Testing in Owerri'
    },
    description: 'Clean Grade-A PS4 Pro 1TB console delivering smooth high-frame gaming and huge library compatibility at an unbeatable price.'
  },
  {
    id: 'ps5-dualsense',
    name: 'Sony DualSense PS5 Wireless Controller',
    brand: 'Sony',
    category: 'gaming',
    subtitle: 'Haptic Feedback • Adaptive Triggers',
    price: 95000,
    originalPrice: 108000,
    rating: 4.9,
    reviews: 65,
    badge: 'Authentic',
    badgeType: 'blue',
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Midnight White/Black'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/gaming-controller.jpg',
    specs: {
      Features: 'Haptic Feedback + Dynamic Adaptive Triggers',
      Audio: 'Built-in Microphone Array + 3.5mm Jack',
      Connectivity: 'PS5, PC, Mac & Mobile Bluetooth',
      Charging: 'USB-C Fast Charging Port',
      Authenticity: '100% Original Sealed Controller'
    },
    description: 'Original Sony DualSense controller with responsive adaptive triggers and immersive haptic feedback for PS5 and PC gaming.'
  },

  /* ======================= 6. AIRPODS & AUDIO (4 Unique Models / 4 Unique Photos) ======================= */
  {
    id: 'airpods-pro-3',
    name: 'Apple AirPods Pro 3 (USB-C Authentic)',
    brand: 'Apple',
    category: 'audio',
    subtitle: 'Active Noise Cancellation • MagSafe',
    price: 340000,
    originalPrice: 375000,
    rating: 4.9,
    reviews: 49,
    badge: 'Authentic',
    badgeType: 'blue',
    storages: ['USB-C Case'],
    defaultStorage: 'USB-C Case',
    colors: ['Gloss White'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/airpods-pro-studio.jpg',
    specs: {
      Audio: 'Adaptive Active Noise Cancellation & Transparency',
      Chip: 'Apple H-Series Spatial Audio Chip',
      Case: 'MagSafe USB-C Case w/ Precision Finding Speaker',
      Resistance: 'IP54 Dust, Sweat & Water Resistant',
      Battery: 'Up to 30 Hours Total Listening'
    },
    description: 'Authentic sealed Apple AirPods Pro with studio-grade noise cancellation, Spatial Audio, and MagSafe USB-C charging case.'
  },
  {
    id: 'anc-headphones-silver',
    name: 'Studio Pro ANC Wireless Headphones',
    brand: 'Sony',
    category: 'audio',
    subtitle: 'Over-Ear ANC • 40hr Battery • Silver',
    price: 185000,
    originalPrice: 210000,
    rating: 4.8,
    reviews: 31,
    badge: 'ANC Pro',
    badgeType: 'dark',
    storages: ['Bluetooth 5.3'],
    defaultStorage: 'Bluetooth 5.3',
    colors: ['Platinum Silver'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/anc-headphones-silver.jpg',
    specs: {
      Cancellation: 'Hybrid Active Noise Cancellation (-42dB)',
      Drivers: '40mm Hi-Res Acoustic Drivers',
      Battery: 'Up to 40 Hours Playback + USB-C Fast Charge',
      Comfort: 'Memory Foam Ear Cushions + Multipoint Pairing',
      Compatibility: 'iPhone, Android, MacBook & Windows'
    },
    description: 'Plush silver over-ear ANC wireless headphones delivering deep rich bass, crystal calls, and all-week battery endurance.'
  },
  {
    id: 'oraimo-freepods-4',
    name: 'Oraimo FreePods 4 ANC Earbuds',
    brand: 'Oraimo',
    category: 'audio',
    subtitle: '35.5hr Playtime • Heavy Bass • ANC',
    price: 32000,
    originalPrice: 38000,
    rating: 4.8,
    reviews: 92,
    badge: 'Best Seller',
    badgeType: 'hot',
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Phantom Black'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/oraimo-freepods-photo.jpg',
    specs: {
      Audio: 'HavyBass™ Tuning + Active Noise Cancellation',
      Playtime: 'Up to 35.5 Hours with Charging Case',
      Calls: '4-Mic Environmental Noise Cancellation',
      Waterproof: 'IPX5 Sweat & Splash Resistant',
      Warranty: '365 Days Official Oraimo Warranty'
    },
    description: 'Original Oraimo FreePods 4 with punchy bass, active noise cancellation, slide-open case, and AniFast quick charging.'
  },
  {
    id: 'itel-budsace-2',
    name: 'itel BudsAce 2 Wireless Earbuds',
    brand: 'itel',
    category: 'audio',
    subtitle: '35hr Battery • AI Call Clarity',
    price: 16500,
    originalPrice: 20000,
    rating: 4.7,
    reviews: 78,
    badge: 'Budget Hit',
    badgeType: 'blue',
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Midnight Black'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/itel-budsace-photo.jpg',
    specs: {
      Battery: 'Up to 35 Hours Combined Playtime',
      Bluetooth: 'Bluetooth 5.3 Ultra-Low Latency Mode',
      Calls: 'AI ENC Clear Voice Calling',
      Charge: 'USB-C Fast Charge (10 min = 3 hrs)',
      Authenticity: '100% Genuine Sealed Pack'
    },
    description: 'Affordable, long-lasting wireless earbuds with clear calls, quick USB-C top-up, and comfortable everyday fit.'
  },

  /* ======================= 7. CHARGERS & ACCESSORIES (3 Unique Models / 3 Unique Photos) ======================= */
  {
    id: 'magsafe-powerbank',
    name: 'Titanium MagSafe 10,000mAh Power Bank',
    brand: 'Apple',
    category: 'accessories',
    subtitle: '15W Wireless + 20W USB-C PD',
    price: 42000,
    originalPrice: 49000,
    rating: 4.8,
    reviews: 45,
    badge: 'MagSafe',
    badgeType: 'blue',
    storages: ['10,000mAh'],
    defaultStorage: '10,000mAh',
    colors: ['Natural Titanium'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/magsafe-powerbank.jpg',
    specs: {
      Capacity: '10,000mAh High-Density Li-Polymer Cell',
      Wireless: 'Strong N52 Magnetic Snap 15W Qi Charging',
      Wired: '20W Bi-Directional USB-C Power Delivery',
      Compatibility: 'iPhone 12–18 Series & Qi Android Phones',
      Finish: 'Slim Anodized Titanium Aluminum Shell'
    },
    description: 'Snap-on metallic MagSafe battery pack that charges your iPhone wirelessly on the move without bulky cables.'
  },
  {
    id: 'gan-charger-65w',
    name: '65W 3-Port GaN USB-C Fast Charger',
    brand: 'Oraimo',
    category: 'accessories',
    subtitle: 'Charges MacBook, iPad & iPhone Fast',
    price: 28000,
    originalPrice: 34000,
    rating: 4.9,
    reviews: 63,
    badge: 'Fast Charge',
    badgeType: 'hot',
    storages: ['65W GaN'],
    defaultStorage: '65W GaN',
    colors: ['Matte Black'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/gan-fast-charger-65w.jpg',
    specs: {
      Output: '65W Max Power Delivery (PD 3.0 & PPS)',
      Ports: 'Triple USB-C Fast Charging Ports',
      Technology: 'Cool-Running Gallium Nitride (GaN) Chip',
      Compatibility: 'MacBook Air/Pro, Dell/HP USB-C, iPhone, Samsung',
      Safety: 'Surge, Over-Voltage & Thermal Protection'
    },
    description: 'Compact 65W triple-USB-C GaN wall charger capable of powering a laptop, iPhone, and earbuds simultaneously.'
  },
  {
    id: 'usbc-hub-7in1',
    name: '7-in-1 Aluminum USB-C Laptop Docking Hub',
    brand: 'Dell',
    category: 'accessories',
    subtitle: '4K HDMI • 100W PD • USB 3.0 • SD',
    price: 18000,
    originalPrice: 23000,
    rating: 4.8,
    reviews: 52,
    badge: 'Essential',
    badgeType: 'dark',
    storages: ['7-in-1'],
    defaultStorage: '7-in-1',
    colors: ['Space Gray'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/usbc-hub-7in1.jpg',
    specs: {
      Video: '4K Ultra HD HDMI Display Output',
      Data: '3x SuperSpeed USB 3.0 (5Gbps) + SD/TF Reader',
      Charging: '100W USB-C Power Delivery Pass-Through',
      Cable: 'Reinforced Braided Nylon Host Cable',
      Compatibility: 'MacBook, iPad Pro, Dell, HP & Lenovo USB-C'
    },
    description: 'Brushed space-gray aluminum 7-in-1 multiport adapter expanding your MacBook, iPad, or Windows ultrabook instantly.'
  }
];
