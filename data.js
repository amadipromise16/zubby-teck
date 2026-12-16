/**
 * ZUBBY TECK — Expanded Product Catalog with Dynamic Storage & Condition Pricing
 * Categories: iphones, smartphones, laptops, audio, gaming, accessories
 * Dynamic Pricing: Base price adjusts live when switching Storage (64GB–1TB) and Condition (Brand New vs UK Used).
 */

window.ZUBBY_STORE = {
  name: 'ZUBBY TECK',
  tagline: 'Reliable Laptops, Smartphones & Tech Accessories Across Nigeria.',
  whatsappDisplay: '09013007188',
  phoneRaw: '2349013007188',
  officePhoneDisplay: '08144158418',
  officePhoneRaw: '+2348144158418',
  email: 'Zubbyzdx@gmail.com',
  location: 'Zubby Teck Store, Owerri, Imo State',
  deliveryFee: 3500,
  hours: 'Mon – Sat: 8:30 AM – 7:00 PM WAT'
};

/**
 * Compute exact Naira price for any product + chosen storage + chosen condition
 */
window.getVariantPricing = function getVariantPricing(product, storage, condition) {
  const base = product.price;
  const storageDelta = (product.storageDelta && product.storageDelta[storage]) || 0;
  let price = base + storageDelta;

  // Apply UK Used vs Brand New condition modifier
  if (product.conditions && product.conditions.includes('Brand New') && product.conditions.includes('UK Used')) {
    const defaultCond = product.defaultCondition || 'Brand New';
    if (defaultCond === 'Brand New' && condition === 'UK Used') {
      price = Math.round((price * (product.ukUsedFactor || 0.74)) / 5000) * 5000;
    } else if (defaultCond === 'UK Used' && condition === 'Brand New') {
      price = Math.round((price * (product.brandNewFactor || 1.32)) / 5000) * 5000;
    }
  }

  let originalPrice = product.originalPrice ? product.originalPrice + storageDelta : null;
  if (originalPrice && product.defaultCondition === 'Brand New' && condition === 'UK Used') {
    originalPrice = Math.round((originalPrice * (product.ukUsedFactor || 0.74)) / 5000) * 5000;
  } else if (originalPrice && product.defaultCondition === 'UK Used' && condition === 'Brand New') {
    originalPrice = Math.round((originalPrice * (product.brandNewFactor || 1.32)) / 5000) * 5000;
  }

  const discountPct =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  return { price, originalPrice, discountPct };
};

window.ZUBBY_PRODUCTS = [
  /* ===================== IPHONES (iPhone X → 18 Pro Max) ===================== */
  {
    id: 'iphone-18-pro-max',
    name: 'iPhone 18 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Deep Burgundy',
    price: 2750000,
    originalPrice: 2950000,
    rating: 5.0,
    reviews: 28,
    badge: 'New',
    badgeType: 'orange',
    flagship: true,
    trending: true,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 280000, '1TB': 560000 },
    colors: ['Deep Burgundy', 'Natural Titanium', 'Black Titanium'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.82,
    image: './assets/iphone-17-orange.jpg',
    gallery: ['./assets/iphone-17-orange.jpg', './assets/iphone-16-pro.jpg', './assets/iphone-black.jpg'],
    specs: {
      Display: '6.9" Super Retina XDR 120Hz ProMotion',
      Chip: 'Next-Gen Apple Pro Silicon (3nm)',
      Camera: '48MP Triple Pro Telephoto System',
      Network: '5G Factory Unlocked (All Nigerian SIMs + eSIM)',
      Warranty: '12 Months Zubby Teck Verified Warranty'
    },
    description:
      'Flagship power finished in striking Deep Burgundy and Aerospace Titanium. 100% factory unlocked, IMEI verified, and ready for delivery nationwide or pickup at Zubby Teck Store.'
  },
  {
    id: 'iphone-17-pro-max',
    name: 'iPhone 17 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Cosmic Orange',
    price: 2450000,
    originalPrice: 2600000,
    rating: 4.9,
    reviews: 34,
    badge: 'New',
    badgeType: 'orange',
    flagship: true,
    trending: true,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 250000, '1TB': 520000 },
    colors: ['Cosmic Orange', 'Black Titanium', 'Desert Titanium'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.8,
    image: './assets/iphone-17-orange.jpg',
    gallery: ['./assets/iphone-17-orange.jpg', './assets/iphone-16-pro.jpg', './assets/iphone-black.jpg'],
    specs: {
      Display: '6.9" Super Retina XDR ProMotion 120Hz',
      Chip: 'Apple A19 Pro',
      Camera: '48MP Fusion + 48MP Telephoto + 48MP Ultra Wide',
      Battery: 'All-Day Pro Endurance · USB-C Fast Charge',
      Warranty: '12 Months Official + Zubby Teck Care'
    },
    description:
      'The headline Cosmic Orange Pro Max built with a wide vapor-cooled titanium plateau, cinema-grade 48MP triple optics, and untouched original factory seal.'
  },
  {
    id: 'iphone-17-pro',
    name: 'iPhone 17 Pro',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Cosmic Orange',
    price: 2050000,
    originalPrice: 2200000,
    rating: 4.9,
    reviews: 29,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 230000, '1TB': 480000 },
    colors: ['Cosmic Orange', 'Silver Titanium', 'Black Titanium'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.79,
    image: './assets/iphone-17-orange.jpg',
    gallery: ['./assets/iphone-17-orange.jpg', './assets/iphone-16-pro.jpg'],
    specs: {
      Display: '6.3" Super Retina XDR 120Hz',
      Chip: 'Apple A19 Pro',
      Camera: '48MP Triple Pro Camera Array',
      Network: '5G Factory Unlocked'
    },
    description:
      'Compact Pro power with zero compromises — same flagship processor and Pro camera system in an ergonomic 6.3-inch titanium chassis.'
  },
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Midnight Black',
    price: 1450000,
    originalPrice: 1560000,
    rating: 4.8,
    reviews: 41,
    badge: 'New',
    badgeType: 'orange',
    flagship: true,
    trending: true,
    storages: ['128GB', '256GB', '512GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 160000, '512GB': 340000 },
    colors: ['Midnight Black', 'Starlight Silver', 'Cobalt Blue'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    image: './assets/iphone-black.jpg',
    gallery: ['./assets/iphone-black.jpg', './assets/iphone-16-pro.jpg'],
    specs: {
      Display: '6.3" OLED 120Hz Display',
      Chip: 'Apple A19',
      Camera: '48MP Dual Fusion Camera System',
      Network: '5G Unlocked (MTN / Airtel / Glo)'
    },
    description:
      'Ultra-clean minimalist Matte Black design, crisp 120Hz OLED display, and lightning-fast performance for everyday creators.'
  },
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Natural Titanium',
    price: 1950000,
    originalPrice: 2150000,
    rating: 5.0,
    reviews: 82,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: true,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 220000, '1TB': 440000 },
    colors: ['Natural Titanium', 'Desert Titanium', 'Black Titanium'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.77,
    image: './assets/iphone-16-pro.jpg',
    gallery: ['./assets/iphone-16-pro.jpg', './assets/iphone-black.jpg'],
    specs: {
      Display: '6.9" Super Retina XDR 120Hz',
      Chip: 'Apple A18 Pro',
      Camera: '48MP Fusion + 5× Optical Telephoto',
      Body: 'Grade 5 Aerospace Titanium'
    },
    description:
      'Most requested flagship in Nigeria. Available both Brand New Sealed and Grade-A UK Used with verified original battery health.'
  },
  {
    id: 'iphone-15-pro-max',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Natural Titanium',
    price: 1480000,
    originalPrice: 1620000,
    rating: 4.9,
    reviews: 67,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 185000, '1TB': 360000 },
    colors: ['Natural Titanium', 'Blue Titanium', 'Black Titanium'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.76,
    image: './assets/iphone-16-pro.jpg',
    gallery: ['./assets/iphone-16-pro.jpg', './assets/iphone-black.jpg'],
    specs: {
      Display: '6.7" Super Retina XDR 120Hz',
      Chip: 'Apple A17 Pro · USB-C 10Gbps',
      Camera: '48MP ProRAW + 5× Telephoto',
      Status: 'Factory Unlocked · True Tone & Face ID Intact'
    },
    description:
      'Titanium build, USB-C convenience, and pro-grade 5× telephoto lens — switch between Brand New and Mint UK Used to match your budget.'
  },
  {
    id: 'iphone-14-pro-max',
    name: 'iPhone 14 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Space Black',
    price: 1050000,
    originalPrice: 1180000,
    rating: 4.9,
    reviews: 59,
    badge: 'Value',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['128GB', '256GB', '512GB', '1TB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 115000, '512GB': 240000, '1TB': 380000 },
    colors: ['Space Black', 'Deep Purple', 'Silver'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.28,
    image: './assets/iphone-black.jpg',
    gallery: ['./assets/iphone-black.jpg', './assets/iphone-16-pro.jpg'],
    specs: {
      Display: '6.7" ProMotion Dynamic Island',
      Chip: 'Apple A16 Bionic',
      Camera: '48MP Pro Camera System',
      Battery: '90%+ Verified Battery Health (UK Used)'
    },
    description:
      'Dynamic Island flagship at a sweet price point. Inspected by Zubby Teck technicians — never opened, original screen & Face ID guaranteed.'
  },
  {
    id: 'iphone-13-pro',
    name: 'iPhone 13 Pro',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Graphite',
    price: 740000,
    originalPrice: 820000,
    rating: 4.8,
    reviews: 73,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['128GB', '256GB', '512GB', '1TB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 85000, '512GB': 175000, '1TB': 260000 },
    colors: ['Graphite', 'Sierra Blue', 'Silver'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.26,
    image: './assets/iphone-16-pro.jpg',
    gallery: ['./assets/iphone-16-pro.jpg', './assets/iphone-black.jpg'],
    specs: {
      Display: '6.1" 120Hz ProMotion OLED',
      Chip: 'Apple A15 Bionic (5-Core GPU)',
      Camera: 'Triple 12MP Cinematic Mode & Macro',
      Status: 'Direct Clean UK Used · Factory Unlocked'
    },
    description:
      'Buttery 120Hz ProMotion screen, surgical stainless steel frame, and rock-solid battery performance.'
  },
  {
    id: 'iphone-12-pro',
    name: 'iPhone 12 Pro',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Pacific Blue',
    price: 495000,
    originalPrice: 560000,
    rating: 4.8,
    reviews: 64,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['128GB', '256GB', '512GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 65000, '512GB': 135000 },
    colors: ['Pacific Blue', 'Graphite', 'Gold'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.25,
    image: './assets/iphone-16-pro.jpg',
    gallery: ['./assets/iphone-16-pro.jpg', './assets/iphone-black.jpg'],
    specs: {
      Display: '6.1" Super Retina XDR OLED',
      Chip: 'Apple A14 Bionic · 5G Ready',
      Camera: 'Triple 12MP + LiDAR Scanner',
      Warranty: '6 Months Zubby Teck Warranty'
    },
    description:
      'Premium stainless steel Pro iPhone with MagSafe, LiDAR Night Mode portraits, and super clean direct UK-used grading.'
  },
  {
    id: 'iphone-12',
    name: 'iPhone 12',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '64GB • Black',
    price: 385000,
    originalPrice: 430000,
    rating: 4.7,
    reviews: 88,
    badge: 'Value',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['64GB', '128GB', '256GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '128GB': 55000, '256GB': 110000 },
    colors: ['Black', 'White', 'Blue'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.28,
    image: './assets/iphone-black.jpg',
    gallery: ['./assets/iphone-black.jpg'],
    specs: {
      Display: '6.1" Super Retina XDR OLED',
      Chip: 'Apple A14 Bionic · 5G',
      Camera: 'Dual 12MP Night Mode',
      Status: 'Clean UK Used · Factory Unlocked'
    },
    description:
      'Flat-edge OLED design with 5G and MagSafe — crisp, fast, and tested by Zubby Teck before dispatch.'
  },
  {
    id: 'iphone-11',
    name: 'iPhone 11',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '64GB • Black',
    price: 295000,
    originalPrice: 335000,
    rating: 4.8,
    reviews: 112,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['64GB', '128GB', '256GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '128GB': 45000, '256GB': 95000 },
    colors: ['Black', 'White', 'Purple'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.3,
    image: './assets/iphone-black.jpg',
    gallery: ['./assets/iphone-black.jpg'],
    specs: {
      Display: '6.1" Liquid Retina HD',
      Chip: 'Apple A13 Bionic',
      Camera: 'Dual 12MP Wide & Ultra-Wide 4K60',
      Status: 'Direct Clean UK Used · Original Screen & Face ID'
    },
    description:
      'All-time Nigerian bestseller — dependable battery, sharp 4K video, and budget-friendly storage options.'
  },
  {
    id: 'iphone-xs-max',
    name: 'iPhone XS Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '64GB • Space Grey',
    price: 245000,
    originalPrice: 280000,
    rating: 4.7,
    reviews: 54,
    badge: 'Budget Pick',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['64GB', '256GB', '512GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '256GB': 45000, '512GB': 90000 },
    colors: ['Space Grey', 'Gold', 'Silver'],
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/iphone-black.jpg',
    gallery: ['./assets/iphone-black.jpg'],
    specs: {
      Display: '6.5" Super Retina OLED',
      Chip: 'Apple A12 Bionic',
      Camera: 'Dual 12MP Portrait Telephoto',
      Status: 'Direct Clean UK Used · Face ID Active'
    },
    description:
      'Big 6.5-inch OLED display and luxury stainless steel feel at an unbeatable entry price.'
  },
  {
    id: 'iphone-x',
    name: 'iPhone X',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '64GB • Space Grey',
    price: 195000,
    originalPrice: 225000,
    rating: 4.6,
    reviews: 49,
    badge: 'Entry',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['64GB', '256GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '256GB': 40000 },
    colors: ['Space Grey', 'Silver'],
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/iphone-black.jpg',
    gallery: ['./assets/iphone-black.jpg'],
    specs: {
      Display: '5.8" Super Retina OLED',
      Chip: 'Apple A11 Bionic',
      Camera: 'Dual 12MP OIS Cameras',
      Status: 'Direct Clean UK Used · Tested & Verified'
    },
    description:
      'Clean, compact OLED iPhone thoroughly tested for screen clarity, battery health, and network reception.'
  },

  /* ===================== ANDROID SMARTPHONES ===================== */
  {
    id: 'samsung-s25-ultra',
    name: 'Galaxy S25 Ultra 5G',
    brand: 'Samsung',
    category: 'smartphones',
    subtitle: '256GB • Titanium Grey',
    price: 1820000,
    originalPrice: 1960000,
    rating: 4.9,
    reviews: 44,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 210000, '1TB': 430000 },
    colors: ['Titanium Grey', 'Titanium Black', 'Titanium Silver'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    image: './assets/samsung-s25-ultra.jpg',
    gallery: ['./assets/samsung-s25-ultra.jpg'],
    specs: {
      Display: '6.9" Dynamic AMOLED 2X Anti-Reflective',
      Processor: 'Snapdragon 8 Elite for Galaxy',
      Camera: '200MP Quad Telephoto + Integrated S-Pen',
      Battery: '5000mAh · 45W Super Fast Charging'
    },
    description:
      'The ultimate Android flagship with 200MP zoom photography, Galaxy AI, and built-in S-Pen.'
  },
  {
    id: 'galaxy-z-flip-6',
    name: 'Galaxy Z Flip 6 5G',
    brand: 'Samsung',
    category: 'smartphones',
    subtitle: '256GB • Deep Purple',
    price: 1350000,
    originalPrice: 1490000,
    rating: 4.8,
    reviews: 27,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 160000 },
    colors: ['Deep Purple', 'Silver Shadow', 'Crafted Black'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.76,
    image: './assets/galaxy-z-flip.jpg',
    gallery: ['./assets/galaxy-z-flip.jpg'],
    specs: {
      Display: '6.7" Foldable AMOLED 120Hz + 3.4" FlexWindow',
      Processor: 'Snapdragon 8 Gen 3',
      Camera: '50MP Pro FlexCam'
    },
    description:
      'Iconic compact foldability with vibrant AMOLED display and flagship 5G performance.'
  },

  /* ===================== MAC & LAPTOPS (MacBook 2019–2025 + Dell, HP, Lenovo) ===================== */
  {
    id: 'macbook-pro-2025-m4',
    name: 'MacBook Pro 14" M4 (2025)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '512GB • Space Black / Silver',
    price: 2450000,
    originalPrice: 2680000,
    rating: 5.0,
    reviews: 64,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: true,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 340000 },
    colors: ['Silver', 'Space Black'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.8,
    image: './assets/macbook-pro.jpg',
    gallery: ['./assets/macbook-pro.jpg'],
    specs: {
      Year: '2025 Edition · Apple M4 Chip',
      Memory: '16GB Unified RAM',
      Display: '14.2" Liquid Retina XDR 120Hz',
      Battery: 'Up to 22 Hours All-Day Battery'
    },
    description:
      'Latest 2025 MacBook Pro built for developers, 4K video editors, and founders. Serial-verified authentic with full Zubby Teck warranty.'
  },
  {
    id: 'macbook-air-2024-m3',
    name: 'MacBook Air M3 (2024)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '256GB • Midnight / Silver',
    price: 1650000,
    originalPrice: 1800000,
    rating: 4.9,
    reviews: 57,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: true,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 240000, '1TB': 480000 },
    colors: ['Midnight', 'Silver', 'Starlight'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    image: './assets/macbook-pro.jpg',
    gallery: ['./assets/macbook-pro.jpg'],
    specs: {
      Year: '2024 Model · Apple M3 Chip',
      Memory: '16GB Unified RAM',
      Display: '13.6" Liquid Retina Display',
      Battery: '18 Hours Silent Fanless Power'
    },
    description:
      'Featherweight power with 18-hour battery life — pick 256GB, 512GB, or 1TB in Brand New or UK Used condition.'
  },
  {
    id: 'macbook-pro-2023-m2',
    name: 'MacBook Pro 14" M2 Pro (2023)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '512GB • Space Grey',
    price: 1580000,
    originalPrice: 1750000,
    rating: 4.9,
    reviews: 42,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 240000 },
    colors: ['Space Grey', 'Silver'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.24,
    image: './assets/macbook-pro.jpg',
    gallery: ['./assets/macbook-pro.jpg'],
    specs: {
      Year: '2023 Model · Apple M2 Pro',
      Memory: '16GB Unified Memory',
      Display: '14.2" Liquid Retina XDR',
      Ports: 'MagSafe 3, HDMI, SD Card, 3× Thunderbolt 4'
    },
    description:
      'Workhorse M2 Pro performance with spotless UK-used grading and low battery cycle count.'
  },
  {
    id: 'macbook-air-2022-m2',
    name: 'MacBook Air M2 (2022)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '256GB • Midnight',
    price: 1180000,
    originalPrice: 1320000,
    rating: 4.9,
    reviews: 61,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 180000 },
    colors: ['Midnight', 'Silver', 'Space Grey'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.25,
    image: './assets/macbook-pro.jpg',
    gallery: ['./assets/macbook-pro.jpg'],
    specs: {
      Year: '2022 Model · Apple M2',
      Memory: '8GB / 16GB Unified RAM',
      Display: '13.6" Liquid Retina with MagSafe 3'
    },
    description:
      'Modern redesigned MacBook Air M2 — crisp, fast, and beloved by remote workers and university students.'
  },
  {
    id: 'macbook-pro-2021-m1-pro',
    name: 'MacBook Pro 14" M1 Pro (2021)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '512GB • Silver',
    price: 1120000,
    originalPrice: 1260000,
    rating: 4.9,
    reviews: 53,
    badge: 'Value Pro',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 190000 },
    colors: ['Silver', 'Space Grey'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.24,
    image: './assets/macbook-pro.jpg',
    gallery: ['./assets/macbook-pro.jpg'],
    specs: {
      Year: '2021 Model · Apple M1 Pro',
      Memory: '16GB Unified RAM',
      Display: '14.2" 120Hz Mini-LED XDR'
    },
    description:
      'Best price-to-performance pro MacBook for coding, motion design, and music production.'
  },
  {
    id: 'macbook-air-2020-m1',
    name: 'MacBook Air M1 (2020)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '256GB • Space Grey',
    price: 780000,
    originalPrice: 870000,
    rating: 4.9,
    reviews: 94,
    badge: 'Bestseller',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 130000 },
    colors: ['Space Grey', 'Silver', 'Gold'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.28,
    image: './assets/macbook-pro.jpg',
    gallery: ['./assets/macbook-pro.jpg'],
    specs: {
      Year: '2020 Model · Apple M1 Chip',
      Memory: '8GB Unified Memory',
      Battery: 'Up to 15 Hours Tested Health'
    },
    description:
      'The legendary M1 MacBook Air — whisper quiet, blazing fast, and cleanly graded by Zubby Teck.'
  },
  {
    id: 'macbook-pro-2019-i9',
    name: 'MacBook Pro 16" Core i9 (2019)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '512GB • Space Grey',
    price: 620000,
    originalPrice: 710000,
    rating: 4.7,
    reviews: 38,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 115000 },
    colors: ['Space Grey', 'Silver'],
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/macbook-pro.jpg',
    gallery: ['./assets/macbook-pro.jpg'],
    specs: {
      Year: '2019 Model · Intel Core i9 (8-Core)',
      Memory: '16GB DDR4 RAM',
      Graphics: 'AMD Radeon Pro 5300M 4GB',
      Display: '16" Retina True Tone + Touch Bar'
    },
    description:
      'Massive 16-inch Retina display with dedicated Radeon GPU — supports both macOS and Windows Boot Camp.'
  },
  {
    id: 'dell-xps-15-oled',
    name: 'Dell XPS 15 OLED',
    brand: 'Dell',
    category: 'laptops',
    subtitle: '512GB • Platinum Silver',
    price: 1850000,
    originalPrice: 2050000,
    rating: 4.9,
    reviews: 48,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 170000 },
    colors: ['Platinum Silver'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.72,
    image: './assets/dell-xps.jpg',
    gallery: ['./assets/dell-xps.jpg'],
    specs: {
      Processor: 'Intel Core Ultra 7 / 16GB DDR5',
      Display: '15.6" 3.5K InfinityEdge OLED Touch',
      Graphics: 'NVIDIA GeForce RTX 4050 6GB'
    },
    description:
      'Machined aluminum flagship Windows workstation for architects, designers, and developers.'
  },
  {
    id: 'hp-spectre-x360-14',
    name: 'HP Spectre x360 14 OLED',
    brand: 'HP',
    category: 'laptops',
    subtitle: '512GB • Nightfall Black',
    price: 1580000,
    originalPrice: 1750000,
    rating: 4.9,
    reviews: 39,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 160000 },
    colors: ['Nightfall Black', 'Natural Silver'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.72,
    image: './assets/hp-spectre.jpg',
    gallery: ['./assets/hp-spectre.jpg'],
    specs: {
      Processor: 'Intel Core Ultra 7 · 16GB RAM',
      Display: '14" 2.8K OLED 120Hz 360° Touch',
      Extras: 'Includes HP Tilt Stylus Pen'
    },
    description:
      'Convertible 2-in-1 luxury ultrabook with deep-black OLED touchscreen and quad Poly Studio speakers.'
  },
  {
    id: 'hp-elitebook-840-g10',
    name: 'HP EliteBook 840 G10',
    brand: 'HP',
    category: 'laptops',
    subtitle: '512GB • Silver',
    price: 760000,
    originalPrice: 860000,
    rating: 4.9,
    reviews: 91,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '256GB': -55000, '512GB': 0, '1TB': 95000 },
    colors: ['Natural Silver'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.32,
    image: './assets/hp-spectre.jpg',
    gallery: ['./assets/hp-spectre.jpg'],
    specs: {
      Processor: 'Intel Core i7 13th Gen · 16GB DDR5',
      Display: '14" FHD+ IPS Anti-Glare',
      Keyboard: 'Backlit Keyboard + Original Type-C Charger'
    },
    description:
      'Corporate workhorse with clean aluminum chassis, crisp backlit keyboard, and 6-month Zubby Teck warranty.'
  },
  {
    id: 'dell-latitude-7430',
    name: 'Dell Latitude 7430',
    brand: 'Dell',
    category: 'laptops',
    subtitle: '256GB • Matte Silver',
    price: 610000,
    originalPrice: 695000,
    rating: 4.8,
    reviews: 76,
    badge: 'Value',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 55000, '1TB': 140000 },
    colors: ['Matte Silver', 'Carbon Black'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.32,
    image: './assets/dell-xps.jpg',
    gallery: ['./assets/dell-xps.jpg'],
    specs: {
      Processor: 'Intel Core i7 12th Gen · 16GB RAM',
      Display: '14" FHD ComfortView Plus',
      Ports: '2× Thunderbolt 4, HDMI, USB-A'
    },
    description:
      'Fast, dependable business laptop ideal for remote work, data analysis, software engineering, and university studies.'
  },
  {
    id: 'lenovo-thinkpad-x1',
    name: 'ThinkPad X1 Carbon G11',
    brand: 'Lenovo',
    category: 'laptops',
    subtitle: '512GB • Carbon Black',
    price: 1120000,
    originalPrice: 1280000,
    rating: 4.9,
    reviews: 54,
    badge: 'Executive',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 125000 },
    colors: ['Carbon Black'],
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.28,
    image: './assets/lenovo-thinkpad.jpg',
    gallery: ['./assets/lenovo-thinkpad.jpg'],
    specs: {
      Processor: 'Intel Core i7-1365U vPro · 16GB RAM',
      Weight: '1.12 kg Carbon-Fiber Body',
      Security: 'Fingerprint + IR Face Login'
    },
    description:
      'Ultra-light carbon fiber executive ultrabook with legendary keyboard feel.'
  },

  /* ===================== AUDIO ===================== */
  {
    id: 'airpods-pro-2',
    name: 'AirPods Pro 2 (USB-C)',
    brand: 'Apple',
    category: 'audio',
    subtitle: 'Audio • White / Black Edition',
    price: 345000,
    originalPrice: 390000,
    rating: 4.9,
    reviews: 72,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: true,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['White', 'Midnight Black'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.72,
    image: './assets/audio-bundle.jpg',
    gallery: ['./assets/audio-bundle.jpg'],
    specs: {
      Chip: 'Apple H2 Audio Chip · Adaptive ANC',
      Case: 'MagSafe USB-C Precision Find My',
      Battery: 'Up to 30 Hours Listening Time'
    },
    description:
      'Studio-clarity calls and active noise cancellation that completely blocks generator and traffic noise.'
  },
  {
    id: 'airpods-4-anc',
    name: 'AirPods 4 (Active Noise Cancellation)',
    brand: 'Apple',
    category: 'audio',
    subtitle: 'Audio • White',
    price: 265000,
    originalPrice: 295000,
    rating: 4.8,
    reviews: 33,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['White'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/audio-bundle.jpg',
    gallery: ['./assets/audio-bundle.jpg'],
    specs: {
      Design: 'Open-Ear Comfort with H2 Spatial Audio',
      Charging: 'USB-C & Wireless Charging Case',
      Resistance: 'IP54 Dust & Sweat Resistant'
    },
    description:
      'Open-fit all-day comfort now with Active Noise Cancellation and crystal-clear Voice Isolation.'
  },
  {
    id: 'sony-wh1000xm5',
    name: 'Sony WH-1000XM5',
    brand: 'Sony',
    category: 'audio',
    subtitle: 'Audio • Black / Silver',
    price: 425000,
    originalPrice: 490000,
    rating: 4.9,
    reviews: 46,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Midnight Black', 'Platinum Silver'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.74,
    image: './assets/audio-bundle.jpg',
    gallery: ['./assets/audio-bundle.jpg'],
    specs: {
      ANC: 'Industry-Leading 8-Mic Noise Cancellation',
      Battery: '30 Hours + 3-Min Quick Charge',
      Pairing: 'Multipoint Bluetooth (Laptop + Phone Together)'
    },
    description:
      'World-class wireless studio headphones for deep focus, travel, and music production.'
  },

  /* ===================== GAMING ===================== */
  {
    id: 'asus-rog-zephyrus-g14',
    name: 'ASUS ROG Zephyrus G14 RTX',
    brand: 'ASUS',
    category: 'gaming',
    subtitle: '1TB • RTX 4060 • Eclipse Grey',
    price: 2180000,
    originalPrice: 2390000,
    rating: 4.9,
    reviews: 31,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '1TB',
    storageDelta: { '512GB': -140000, '1TB': 0 },
    colors: ['Eclipse Grey', 'Moonlight White'],
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    image: './assets/asus-rog-gaming.jpg',
    gallery: ['./assets/asus-rog-gaming.jpg'],
    specs: {
      Processor: 'AMD Ryzen 9 8945HS · 16GB RAM',
      Graphics: 'NVIDIA GeForce RTX 4060 8GB',
      Display: '14" 3K ROG Nebula OLED 120Hz'
    },
    description:
      'Sleek CNC aluminum gaming & 3D rendering beast that crushes AAA games, Blender, and Unreal Engine.'
  },
  {
    id: 'dualsense-ps5-controller',
    name: 'DualSense Wireless Controller',
    brand: 'Sony',
    category: 'gaming',
    subtitle: 'Gaming • White / Midnight Black',
    price: 95000,
    originalPrice: 110000,
    rating: 4.9,
    reviews: 62,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['White', 'Midnight Black', 'Spider Red'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/gaming-controller.jpg',
    gallery: ['./assets/gaming-controller.jpg'],
    specs: {
      Compatibility: 'PlayStation 5, PC, Mac & iPhone',
      Feedback: 'Adaptive Triggers & Haptic Feedback',
      Connection: 'Bluetooth + USB-C'
    },
    description:
      '100% original Sony DualSense PS5 controller with adaptive triggers and immersive haptic feedback.'
  },
  {
    id: 'hyperx-cloud-ii',
    name: 'HyperX Cloud II Gaming Headset',
    brand: 'HyperX',
    category: 'gaming',
    subtitle: 'Gaming • Black / Red',
    price: 115000,
    originalPrice: 135000,
    rating: 4.8,
    reviews: 37,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Black / Red', 'Gunmetal'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/audio-bundle.jpg',
    gallery: ['./assets/audio-bundle.jpg'],
    specs: {
      Audio: '7.1 Virtual Surround Sound · 53mm Drivers',
      Mic: 'Detachable Noise-Cancelling Microphone',
      Compatibility: 'PS5, PC, Mac, Xbox & Mobile'
    },
    description:
      'Signature memory foam comfort and tournament-grade directional sound for competitive gaming.'
  },

  /* ===================== ACCESSORIES ===================== */
  {
    id: 'zubby-140w-gan-kit',
    name: 'Anker 140W GaN Fast Power Kit',
    brand: 'Anker',
    category: 'accessories',
    subtitle: '140W Charger • 7-in-1 Hub • Power Bank',
    price: 125000,
    originalPrice: 155000,
    rating: 4.9,
    reviews: 69,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Matte Black', 'Titanium Silver'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/tech-accessories.jpg',
    gallery: ['./assets/tech-accessories.jpg'],
    specs: {
      Output: '140W PD 3.1 (MacBook + iPhone Simultaneously)',
      Hub: 'Aluminum 7-in-1 4K HDMI + 100W Pass-Through',
      Safety: 'Active Surge & Voltage Guard for Nigeria'
    },
    description:
      'Keep your MacBook, Dell, HP, and iPhone powered safely with surge-protected GaN fast charging.'
  },
  {
    id: 'magsafe-10k-powerbank',
    name: 'Anker MagSafe 10,000mAh Power Bank',
    brand: 'Anker',
    category: 'accessories',
    subtitle: '10,000mAh • Qi2 Magnetic Fast Charge',
    price: 58000,
    originalPrice: 68000,
    rating: 4.8,
    reviews: 41,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Titanium Grey', 'Obsidian Black'],
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    image: './assets/tech-accessories.jpg',
    gallery: ['./assets/tech-accessories.jpg'],
    specs: {
      Capacity: '10,000mAh High-Density Li-Polymer',
      Wireless: '15W Qi2 Magnetic Snap + 20W USB-C PD',
      Design: 'Ultra-Slim Brushed Alloy'
    },
    description:
      'Snap cleanly onto the back of your iPhone 12–18 for cable-free fast charging anywhere.'
  }
];

window.ZUBBY_REVIEWS = [
  {
    name: 'Chinedu Okafor',
    role: 'Owerri, Imo State',
    product: 'MacBook Pro 14" M4 (2025)',
    text: 'Picked up my MacBook Pro directly at Zubby Teck Store in Owerri. Everything was clean, original, and checked right in front of me before payment. Very reliable people.'
  },
  {
    name: 'Amina Abdullahi',
    role: 'Abuja',
    product: 'iPhone 17 Pro Max',
    text: 'Chatted with Zubby Teck on WhatsApp, saw a clear video of the exact phone before dispatch, and got it in Abuja the next day sealed and factory unlocked.'
  },
  {
    name: 'Tunde Adeyemi',
    role: 'Port Harcourt',
    product: 'Dell XPS 15 OLED',
    text: 'Honest pricing and very clean laptop condition. Battery lasts long, original charger came with it, and customer care followed up after delivery.'
  },
  {
    name: 'Ngozi Eze',
    role: 'Lagos',
    product: 'MacBook Air M3 (2024)',
    text: 'Bought my laptop and AirPods from Zubby Teck. Easy communication on WhatsApp, straightforward prices, and no hidden issues at all.'
  }
];

window.ZUBBY_FAQS = [
  {
    q: 'Are Zubby Teck laptops and phones original and unlocked?',
    a: 'Yes. Every laptop, iPhone, Samsung phone, and accessory sold at Zubby Teck is carefully inspected for original parts, clean battery health, and full Nigerian network compatibility before delivery.'
  },
  {
    q: 'How does Pay on Delivery (Owerri) work?',
    a: 'Customers in Owerri can select Pay on Delivery (Owerri) at checkout or choose Pickup at Zubby Teck Store to inspect their device physically before making payment.'
  },
  {
    q: 'Can I order from Lagos, Abuja, Port Harcourt, or other states?',
    a: 'Yes. Place your order through WhatsApp or Standard Delivery at checkout. We show you the exact device on video if requested and send it securely to your city within 1–5 days.'
  },
  {
    q: 'What is the difference between Brand New and UK Used?',
    a: 'Brand New devices come factory sealed with full manufacturer & store warranty. UK Used devices are clean, carefully graded foreign-used units with original screens, working Face ID/True Tone, strong battery life, and Zubby Teck store warranty.'
  }
];

window.formatNaira = function formatNaira(amount) {
  return '₦' + Number(amount).toLocaleString('en-NG');
};
