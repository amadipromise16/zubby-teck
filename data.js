/**
 * ZUBBY TECK — Full Nigerian Market Catalog (46 Products)
 * Realistic Naira Pricing · Distinct Model Images · Live Color Switching · Brand New Carton vs UK Used
 */

window.ZUBBY_STORE = {
  name: 'ZUBBY TECK',
  tagline: 'Reliable Laptops, Smartphones, Audio, Gaming & Tech Accessories.',
  whatsappDisplay: '09013007188',
  phoneRaw: '2349013007188',
  officePhoneDisplay: '08144158418',
  officePhoneRaw: '+2348144158418',
  email: 'Zubbyzdx@gmail.com',
  location: 'Zubby Teck Store, Owerri, Imo State',
  deliveryFee: 3500
};

/**
 * Dynamic variant pricing engine: recalculates live when user taps Storage (64GB–1TB) or Condition (Brand New / UK Used)
 */
window.getVariantPricing = function getVariantPricing(product, storage, condition) {
  const base = product.price;
  const storageDelta = (product.storageDelta && product.storageDelta[storage]) || 0;
  let price = base + storageDelta;

  if (product.conditions && product.conditions.includes('Brand New') && product.conditions.includes('UK Used')) {
    const defaultCond = product.defaultCondition || 'Brand New';
    if (defaultCond === 'Brand New' && condition === 'UK Used') {
      price = Math.round((price * (product.ukUsedFactor || 0.76)) / 5000) * 5000;
    } else if (defaultCond === 'UK Used' && condition === 'Brand New') {
      price = Math.round((price * (product.brandNewFactor || 1.36)) / 5000) * 5000;
    }
  }

  let originalPrice = product.originalPrice ? product.originalPrice + storageDelta : null;
  if (originalPrice && product.defaultCondition === 'Brand New' && condition === 'UK Used') {
    originalPrice = Math.round((originalPrice * (product.ukUsedFactor || 0.76)) / 5000) * 5000;
  } else if (originalPrice && product.defaultCondition === 'UK Used' && condition === 'Brand New') {
    originalPrice = Math.round((originalPrice * (product.brandNewFactor || 1.36)) / 5000) * 5000;
  }

  const discountPct =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  return { price, originalPrice, discountPct };
};

/**
 * Resolve exact image & subtle finish grade for the selected Color pill so every color click visibly changes the product!
 */
window.getColorVisual = function getColorVisual(product, color) {
  const img = (product.colorImages && product.colorImages[color]) || product.image;
  const filter = (product.colorFilters && product.colorFilters[color]) || 'none';
  return { img, filter };
};

window.ZUBBY_PRODUCTS = [
  /* ===================== IPHONES (iPhone X → 18 Pro Max) ===================== */
  {
    id: 'iphone-18-pro-max',
    name: 'iPhone 18 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Deep Burgundy',
    price: 2150000,
    originalPrice: 2300000,
    rating: 5.0,
    reviews: 28,
    badge: 'New',
    badgeType: 'orange',
    flagship: true,
    trending: true,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 220000, '1TB': 460000 },
    colors: ['Deep Burgundy', 'Pearl White', 'Cosmic Orange', 'Black Titanium'],
    colorImages: {
      'Deep Burgundy': './assets/iphone-18-burgundy.jpg',
      'Pearl White': './assets/iphone-17-silver.jpg',
      'Cosmic Orange': './assets/iphone-17-orange.jpg',
      'Black Titanium': './assets/iphone-black.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.81,
    boxTheme: 'apple-dark',
    image: './assets/iphone-18-burgundy.jpg',
    gallery: ['./assets/iphone-18-burgundy.jpg', './assets/iphone-17-silver.jpg', './assets/iphone-17-orange.jpg'],
    specs: {
      Display: '6.9" Super Retina XDR 120Hz ProMotion',
      Chip: 'Next-Gen Apple Pro Silicon',
      Camera: '48MP Wide Bar Triple Pro Camera System',
      Network: '5G Factory Unlocked (All Nigerian Networks)',
      Warranty: '12 Months Store & Official Warranty (Brand New)'
    },
    description:
      'Finished in signature Deep Burgundy titanium with the wide Pro camera plateau. Available Brand New sealed with retail box or clean Grade-A UK Used.'
  },
  {
    id: 'iphone-17-pro-max',
    name: 'iPhone 17 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Cosmic Orange',
    price: 1880000,
    originalPrice: 2020000,
    rating: 4.9,
    reviews: 34,
    badge: 'New',
    badgeType: 'orange',
    flagship: true,
    trending: true,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 200000, '1TB': 420000 },
    colors: ['Cosmic Orange', 'Pearl White', 'Black Titanium', 'Deep Burgundy'],
    colorImages: {
      'Cosmic Orange': './assets/iphone-17-orange.jpg',
      'Pearl White': './assets/iphone-17-silver.jpg',
      'Black Titanium': './assets/iphone-black.jpg',
      'Deep Burgundy': './assets/iphone-18-burgundy.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.8,
    boxTheme: 'apple-light',
    image: './assets/iphone-17-orange.jpg',
    gallery: ['./assets/iphone-17-orange.jpg', './assets/iphone-17-silver.jpg', './assets/iphone-black.jpg'],
    specs: {
      Display: '6.9" Super Retina XDR 120Hz',
      Chip: 'Apple A19 Pro',
      Camera: '48MP Triple Pro Optical System',
      Network: '5G Factory Unlocked'
    },
    description:
      'Cosmic Orange titanium flagship with vapor-cooled performance, Pro camera plateau, and crisp 120Hz OLED display.'
  },
  {
    id: 'iphone-17-pro',
    name: 'iPhone 17 Pro',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Pearl White',
    price: 1620000,
    originalPrice: 1740000,
    rating: 4.9,
    reviews: 29,
    badge: 'New',
    badgeType: 'orange',
    flagship: true,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 185000, '1TB': 380000 },
    colors: ['Pearl White', 'Cosmic Orange', 'Black Titanium'],
    colorImages: {
      'Pearl White': './assets/iphone-17-silver.jpg',
      'Cosmic Orange': './assets/iphone-17-orange.jpg',
      'Black Titanium': './assets/iphone-black.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.8,
    boxTheme: 'apple-light',
    image: './assets/iphone-17-silver.jpg',
    gallery: ['./assets/iphone-17-silver.jpg', './assets/iphone-17-orange.jpg'],
    specs: {
      Display: '6.3" Super Retina XDR 120Hz',
      Chip: 'Apple A19 Pro',
      Camera: '48MP Triple Pro Array',
      Network: '5G Factory Unlocked'
    },
    description:
      'Clean Pearl White silver-titanium finish with flagship Pro performance in a compact 6.3-inch body.'
  },
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Midnight Black',
    price: 1220000,
    originalPrice: 1320000,
    rating: 4.8,
    reviews: 41,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['128GB', '256GB', '512GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 135000, '512GB': 285000 },
    colors: ['Midnight Black', 'Pearl White', 'Sierra Blue'],
    colorImages: {
      'Midnight Black': './assets/iphone-black.jpg',
      'Pearl White': './assets/iphone-17-silver.jpg',
      'Sierra Blue': './assets/iphone-13-blue.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.79,
    boxTheme: 'apple-light',
    image: './assets/iphone-black.jpg',
    gallery: ['./assets/iphone-black.jpg', './assets/iphone-17-silver.jpg'],
    specs: {
      Display: '6.3" OLED 120Hz',
      Chip: 'Apple A19',
      Camera: '48MP Dual Fusion Camera',
      Network: '5G Factory Unlocked'
    },
    description:
      'Sleek matte Midnight Black iPhone 17 with smooth 120Hz display and all-day battery life.'
  },
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Natural Titanium',
    price: 1650000,
    originalPrice: 1790000,
    rating: 5.0,
    reviews: 82,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 190000, '1TB': 380000 },
    colors: ['Natural Titanium', 'White Titanium', 'Black Titanium', 'Desert Titanium'],
    colorImages: {
      'Natural Titanium': './assets/iphone-16-pro.jpg',
      'White Titanium': './assets/iphone-17-silver.jpg',
      'Black Titanium': './assets/iphone-black.jpg',
      'Desert Titanium': './assets/iphone-16-pro.jpg'
    },
    colorFilters: {
      'Desert Titanium': 'sepia(0.28) saturate(1.18) brightness(1.02)'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.76,
    boxTheme: 'apple-dark',
    image: './assets/iphone-16-pro.jpg',
    gallery: ['./assets/iphone-16-pro.jpg', './assets/iphone-black.jpg', './assets/iphone-17-silver.jpg'],
    specs: {
      Display: '6.9" Super Retina XDR 120Hz',
      Chip: 'Apple A18 Pro',
      Camera: '48MP Fusion + 5× Telephoto',
      Body: 'Grade 5 Aerospace Titanium'
    },
    description:
      'Authentic Natural Titanium iPhone 16 Pro Max — switch between Brand New Sealed (₦1,650,000) and clean UK Used (₦1,255,000).'
  },
  {
    id: 'iphone-15-pro-max',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '256GB • Natural Titanium',
    price: 980000,
    originalPrice: 1080000,
    rating: 4.9,
    reviews: 67,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 155000, '1TB': 310000 },
    colors: ['Natural Titanium', 'Blue Titanium', 'Black Titanium'],
    colorImages: {
      'Natural Titanium': './assets/iphone-16-pro.jpg',
      'Blue Titanium': './assets/iphone-13-blue.jpg',
      'Black Titanium': './assets/iphone-black.jpg'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.45,
    boxTheme: 'apple-dark',
    image: './assets/iphone-16-pro.jpg',
    gallery: ['./assets/iphone-16-pro.jpg', './assets/iphone-13-blue.jpg'],
    specs: {
      Display: '6.7" Super Retina XDR 120Hz',
      Chip: 'Apple A17 Pro · USB-C',
      Camera: '48MP + 5× Optical Zoom',
      Status: 'Factory Unlocked · Clean Battery Health'
    },
    description:
      'Clean UK Used iPhone 15 Pro Max starting at ₦980,000, or choose Brand New Sealed with carton.'
  },
  {
    id: 'iphone-14-pro-max',
    name: 'iPhone 14 Pro Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Deep Purple',
    price: 780000,
    originalPrice: 860000,
    rating: 4.9,
    reviews: 59,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['128GB', '256GB', '512GB', '1TB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 95000, '512GB': 195000, '1TB': 320000 },
    colors: ['Deep Purple', 'Space Black', 'Silver', 'Gold'],
    colorImages: {
      'Deep Purple': './assets/iphone-14-purple.jpg',
      'Space Black': './assets/iphone-black.jpg',
      Silver: './assets/iphone-17-silver.jpg',
      Gold: './assets/iphone-16-pro.jpg'
    },
    colorFilters: {
      Gold: 'sepia(0.35) saturate(1.3) brightness(1.03)'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.48,
    boxTheme: 'apple-dark',
    image: './assets/iphone-14-purple.jpg',
    gallery: ['./assets/iphone-14-purple.jpg', './assets/iphone-black.jpg'],
    specs: {
      Display: '6.7" Dynamic Island ProMotion 120Hz',
      Chip: 'Apple A16 Bionic',
      Camera: '48MP Triple Pro Camera',
      Status: 'Clean UK Used · Original Screen & Face ID'
    },
    description:
      'Iconic Deep Purple iPhone 14 Pro Max with Dynamic Island and crisp 48MP triple lenses.'
  },
  {
    id: 'iphone-13-pro',
    name: 'iPhone 13 Pro',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Sierra Blue',
    price: 485000,
    originalPrice: 540000,
    rating: 4.8,
    reviews: 73,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['128GB', '256GB', '512GB', '1TB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 65000, '512GB': 140000, '1TB': 220000 },
    colors: ['Sierra Blue', 'Graphite', 'Silver'],
    colorImages: {
      'Sierra Blue': './assets/iphone-13-blue.jpg',
      Graphite: './assets/iphone-black.jpg',
      Silver: './assets/iphone-16-pro.jpg'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.45,
    boxTheme: 'apple-dark',
    image: './assets/iphone-13-blue.jpg',
    gallery: ['./assets/iphone-13-blue.jpg', './assets/iphone-black.jpg'],
    specs: {
      Display: '6.1" 120Hz ProMotion OLED',
      Chip: 'Apple A15 Bionic',
      Camera: 'Triple 12MP Macro & Cinematic Mode',
      Status: 'Direct Clean UK Used · Factory Unlocked'
    },
    description:
      'Signature Sierra Blue iPhone 13 Pro with smooth 120Hz ProMotion display and strong battery life.'
  },
  {
    id: 'iphone-12-pro',
    name: 'iPhone 12 Pro',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '128GB • Pacific Blue',
    price: 375000,
    originalPrice: 425000,
    rating: 4.8,
    reviews: 64,
    badge: 'Value',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['128GB', '256GB', '512GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 50000, '512GB': 110000 },
    colors: ['Pacific Blue', 'Graphite', 'Silver'],
    colorImages: {
      'Pacific Blue': './assets/iphone-13-blue.jpg',
      Graphite: './assets/iphone-black.jpg',
      Silver: './assets/iphone-16-pro.jpg'
    },
    colorFilters: {
      'Pacific Blue': 'brightness(0.92) saturate(1.18)'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.42,
    boxTheme: 'apple-dark',
    image: './assets/iphone-13-blue.jpg',
    gallery: ['./assets/iphone-13-blue.jpg', './assets/iphone-black.jpg'],
    specs: {
      Display: '6.1" Super Retina XDR OLED',
      Chip: 'Apple A14 Bionic · 5G',
      Camera: 'Triple 12MP + LiDAR Scanner'
    },
    description:
      'Stainless-steel Pro iPhone with triple camera array, LiDAR portrait focus, and 5G connectivity.'
  },
  {
    id: 'iphone-12',
    name: 'iPhone 12',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '64GB • Glossy Black',
    price: 305000,
    originalPrice: 345000,
    rating: 4.7,
    reviews: 88,
    badge: 'Value',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['64GB', '128GB', '256GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '128GB': 45000, '256GB': 95000 },
    colors: ['Black', 'Blue', 'White'],
    colorImages: {
      Black: './assets/iphone-11-12-dual.jpg',
      Blue: './assets/iphone-11-12-dual.jpg',
      White: './assets/iphone-11-12-dual.jpg'
    },
    colorFilters: {
      Blue: 'hue-rotate(195deg) saturate(1.5) brightness(1.06)',
      White: 'brightness(1.22) contrast(0.95)'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.42,
    boxTheme: 'apple-light',
    image: './assets/iphone-11-12-dual.jpg',
    gallery: ['./assets/iphone-11-12-dual.jpg'],
    specs: {
      Display: '6.1" Super Retina XDR OLED',
      Chip: 'Apple A14 Bionic · 5G',
      Camera: 'Dual 12MP Wide & Ultra-Wide'
    },
    description:
      'Flat-edge dual-camera iPhone 12 with crisp OLED screen, MagSafe, and clean UK-used grading.'
  },
  {
    id: 'iphone-11',
    name: 'iPhone 11',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '64GB • Black',
    price: 255000,
    originalPrice: 290000,
    rating: 4.8,
    reviews: 112,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['64GB', '128GB', '256GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '128GB': 40000, '256GB': 85000 },
    colors: ['Black', 'Purple', 'White'],
    colorImages: {
      Black: './assets/iphone-11-12-dual.jpg',
      Purple: './assets/iphone-11-12-dual.jpg',
      White: './assets/iphone-11-12-dual.jpg'
    },
    colorFilters: {
      Purple: 'hue-rotate(255deg) saturate(1.35) brightness(1.08)',
      White: 'brightness(1.2) contrast(0.94)'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.44,
    boxTheme: 'apple-light',
    image: './assets/iphone-11-12-dual.jpg',
    gallery: ['./assets/iphone-11-12-dual.jpg'],
    specs: {
      Display: '6.1" Liquid Retina HD',
      Chip: 'Apple A13 Bionic',
      Camera: 'Dual 12MP 4K60 Camera'
    },
    description:
      'Reliable dual-camera everyday iPhone with strong battery life, untouched screen, and working Face ID.'
  },
  {
    id: 'iphone-xs-max',
    name: 'iPhone XS Max',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '64GB • Space Grey',
    price: 220000,
    originalPrice: 250000,
    rating: 4.7,
    reviews: 54,
    badge: 'Budget Pick',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['64GB', '256GB', '512GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '256GB': 40000, '512GB': 80000 },
    colors: ['Space Grey', 'Gold', 'Silver'],
    colorImages: {
      'Space Grey': './assets/iphone-x-xs.jpg',
      Gold: './assets/iphone-x-xs.jpg',
      Silver: './assets/iphone-x-xs.jpg'
    },
    colorFilters: {
      Gold: 'sepia(0.38) saturate(1.35) brightness(1.08)',
      Silver: 'brightness(1.18) saturate(0.75)'
    },
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/iphone-x-xs.jpg',
    gallery: ['./assets/iphone-x-xs.jpg'],
    specs: {
      Display: '6.5" Super Retina OLED',
      Chip: 'Apple A12 Bionic',
      Camera: 'Vertical Dual 12MP Portrait Camera'
    },
    description:
      'Large 6.5-inch OLED display with classic stainless-steel vertical dual-lens camera design.'
  },
  {
    id: 'iphone-x',
    name: 'iPhone X',
    brand: 'Apple',
    category: 'iphones',
    subtitle: '64GB • Space Grey',
    price: 180000,
    originalPrice: 205000,
    rating: 4.6,
    reviews: 49,
    badge: 'Entry',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['64GB', '256GB'],
    defaultStorage: '64GB',
    storageDelta: { '64GB': 0, '256GB': 35000 },
    colors: ['Space Grey', 'Silver'],
    colorImages: {
      'Space Grey': './assets/iphone-x-xs.jpg',
      Silver: './assets/iphone-x-xs.jpg'
    },
    colorFilters: {
      Silver: 'brightness(1.2) saturate(0.7)'
    },
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/iphone-x-xs.jpg',
    gallery: ['./assets/iphone-x-xs.jpg'],
    specs: {
      Display: '5.8" Super Retina OLED',
      Chip: 'Apple A11 Bionic',
      Camera: 'Vertical Dual 12MP OIS'
    },
    description:
      'Clean, compact OLED iPhone tested for screen clarity, Face ID, and smooth daily use.'
  },

  /* ===================== SAMSUNG SMARTPHONES ===================== */
  {
    id: 'samsung-s25-ultra',
    name: 'Samsung Galaxy S25 Ultra 5G',
    brand: 'Samsung',
    category: 'smartphones',
    subtitle: '256GB • Titanium Grey',
    price: 1680000,
    originalPrice: 1820000,
    rating: 4.9,
    reviews: 44,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 185000, '1TB': 390000 },
    colors: ['Titanium Grey', 'Titanium Black', 'Titanium Silver'],
    colorImages: {
      'Titanium Grey': './assets/samsung-s25-ultra.jpg',
      'Titanium Black': './assets/samsung-s25-ultra.jpg',
      'Titanium Silver': './assets/samsung-s25-ultra.jpg'
    },
    colorFilters: {
      'Titanium Black': 'brightness(0.84) contrast(1.12)',
      'Titanium Silver': 'brightness(1.1) saturate(0.75)'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    boxTheme: 'samsung-dark',
    image: './assets/samsung-s25-ultra.jpg',
    gallery: ['./assets/samsung-s25-ultra.jpg'],
    specs: {
      Display: '6.9" Dynamic AMOLED 2X 120Hz',
      Processor: 'Snapdragon 8 Elite for Galaxy',
      Camera: '200MP Quad Telephoto + S-Pen',
      Battery: '5000mAh · 45W Fast Charge'
    },
    description:
      'Samsung’s flagship powerhouse with 200MP camera, integrated S-Pen, and full Nigerian 5G support.'
  },
  {
    id: 'samsung-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra 5G',
    brand: 'Samsung',
    category: 'smartphones',
    subtitle: '256GB • Titanium Grey',
    price: 1260000,
    originalPrice: 1380000,
    rating: 4.9,
    reviews: 52,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 150000, '1TB': 320000 },
    colors: ['Titanium Grey', 'Titanium Black', 'Titanium Violet'],
    colorImages: {
      'Titanium Grey': './assets/samsung-s25-ultra.jpg',
      'Titanium Black': './assets/samsung-s25-ultra.jpg',
      'Titanium Violet': './assets/samsung-s25-ultra.jpg'
    },
    colorFilters: {
      'Titanium Black': 'brightness(0.84) contrast(1.12)',
      'Titanium Violet': 'hue-rotate(250deg) saturate(1.25)'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.76,
    boxTheme: 'samsung-dark',
    image: './assets/samsung-s25-ultra.jpg',
    gallery: ['./assets/samsung-s25-ultra.jpg'],
    specs: {
      Display: '6.8" Flat Anti-Reflective AMOLED',
      Processor: 'Snapdragon 8 Gen 3 · Galaxy AI',
      Camera: '200MP Quad Camera + S-Pen'
    },
    description:
      'Titanium build with Galaxy AI, crisp flat anti-glare AMOLED display, and S-Pen included.'
  },
  {
    id: 'samsung-s23-ultra',
    name: 'Samsung Galaxy S23 Ultra 5G',
    brand: 'Samsung',
    category: 'smartphones',
    subtitle: '256GB • Phantom Black',
    price: 720000,
    originalPrice: 790000,
    rating: 4.8,
    reviews: 61,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 110000 },
    colors: ['Phantom Black', 'Cream', 'Green'],
    colorImages: {
      'Phantom Black': './assets/samsung-s25-ultra.jpg',
      Cream: './assets/samsung-s25-ultra.jpg',
      Green: './assets/samsung-s25-ultra.jpg'
    },
    colorFilters: {
      'Phantom Black': 'brightness(0.84) contrast(1.1)',
      Cream: 'sepia(0.22) brightness(1.08)',
      Green: 'hue-rotate(85deg) saturate(1.15)'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.35,
    boxTheme: 'samsung-dark',
    image: './assets/samsung-s25-ultra.jpg',
    gallery: ['./assets/samsung-s25-ultra.jpg'],
    specs: {
      Display: '6.8" Dynamic AMOLED 2X 120Hz',
      Processor: 'Snapdragon 8 Gen 2',
      Camera: '200MP + 10× Optical Periscope Zoom'
    },
    description:
      'Incredible value flagship Samsung with 100× Space Zoom, S-Pen, and spotless UK Used condition.'
  },
  {
    id: 'galaxy-z-flip-6',
    name: 'Samsung Galaxy Z Flip 6 5G',
    brand: 'Samsung',
    category: 'smartphones',
    subtitle: '256GB • Deep Purple',
    price: 1120000,
    originalPrice: 1250000,
    rating: 4.8,
    reviews: 27,
    badge: 'Foldable',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 140000 },
    colors: ['Deep Purple', 'Silver Shadow', 'Crafted Black'],
    colorImages: {
      'Deep Purple': './assets/galaxy-z-flip.jpg',
      'Silver Shadow': './assets/galaxy-z-flip.jpg',
      'Crafted Black': './assets/galaxy-z-flip.jpg'
    },
    colorFilters: {
      'Silver Shadow': 'saturate(0.18) brightness(1.1)',
      'Crafted Black': 'saturate(0.25) brightness(0.82) contrast(1.12)'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.77,
    boxTheme: 'samsung-dark',
    image: './assets/galaxy-z-flip.jpg',
    gallery: ['./assets/galaxy-z-flip.jpg'],
    specs: {
      Display: '6.7" Foldable AMOLED 120Hz + FlexWindow',
      Processor: 'Snapdragon 8 Gen 3',
      Camera: '50MP Pro FlexCam'
    },
    description:
      'Pocket-sized luxury foldable with smooth hinge and bright AMOLED cover screen.'
  },
  {
    id: 'samsung-a55-5g',
    name: 'Samsung Galaxy A55 5G',
    brand: 'Samsung',
    category: 'smartphones',
    subtitle: '128GB • Awesome Navy',
    price: 465000,
    originalPrice: 510000,
    rating: 4.8,
    reviews: 49,
    badge: 'Value',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['128GB', '256GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 65000 },
    colors: ['Awesome Navy', 'Awesome Iceblue', 'Awesome Lilac'],
    colorImages: {
      'Awesome Navy': './assets/samsung-s25-ultra.jpg',
      'Awesome Iceblue': './assets/samsung-s25-ultra.jpg',
      'Awesome Lilac': './assets/samsung-s25-ultra.jpg'
    },
    colorFilters: {
      'Awesome Navy': 'hue-rotate(190deg) brightness(0.88)',
      'Awesome Iceblue': 'hue-rotate(175deg) brightness(1.08) saturate(1.15)',
      'Awesome Lilac': 'hue-rotate(255deg) brightness(1.06)'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    boxTheme: 'samsung-light',
    image: './assets/samsung-s25-ultra.jpg',
    gallery: ['./assets/samsung-s25-ultra.jpg'],
    specs: {
      Display: '6.6" Super AMOLED 120Hz',
      Battery: '5000mAh · IP67 Water Resistant',
      Camera: '50MP OIS Triple Camera'
    },
    description:
      'Brushed aluminum frame, IP67 water resistance, and 120Hz Super AMOLED at a friendly price.'
  },

  /* ===================== MAC & LAPTOPS (Apple 2019–2026, HP, Dell, Lenovo) ===================== */
  {
    id: 'macbook-pro-2026-m5',
    name: 'MacBook Pro 14" M5 (2026)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '512GB • Space Black',
    price: 2580000,
    originalPrice: 2780000,
    rating: 5.0,
    reviews: 31,
    badge: '2026 New',
    badgeType: 'orange',
    flagship: false,
    trending: true,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 350000 },
    colors: ['Space Black', 'Silver'],
    colorImages: {
      'Space Black': './assets/macbook-spaceblack.jpg',
      Silver: './assets/macbook-pro.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.82,
    boxTheme: 'apple-light',
    image: './assets/macbook-spaceblack.jpg',
    gallery: ['./assets/macbook-spaceblack.jpg', './assets/macbook-pro.jpg'],
    specs: {
      Model: '2026 Latest Edition · Apple M5 Chip',
      Memory: '16GB / 24GB Unified RAM',
      Display: '14.2" Liquid Retina XDR 120Hz',
      Battery: 'Up to 24 Hours Battery Life'
    },
    description:
      'The latest 2026 MacBook Pro built for developers, creators, and heavy pro workflows — available Brand New sealed with retail carton or mint UK Used.'
  },
  {
    id: 'macbook-air-2026-m4',
    name: 'MacBook Air M4 (2026)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '256GB • Silver / Starlight',
    price: 1780000,
    originalPrice: 1920000,
    rating: 5.0,
    reviews: 27,
    badge: '2026 New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 240000, '1TB': 480000 },
    colors: ['Silver', 'Midnight', 'Starlight'],
    colorImages: {
      Silver: './assets/macbook-pro.jpg',
      Midnight: './assets/macbook-spaceblack.jpg',
      Starlight: './assets/macbook-pro.jpg'
    },
    colorFilters: {
      Starlight: 'sepia(0.26) saturate(1.18) brightness(1.03)'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.8,
    boxTheme: 'apple-light',
    image: './assets/macbook-pro.jpg',
    gallery: ['./assets/macbook-pro.jpg', './assets/macbook-spaceblack.jpg'],
    specs: {
      Model: '2026 Edition · Apple M4 Chip',
      Memory: '16GB Unified RAM',
      Display: '13.6" Liquid Retina',
      Battery: 'Up to 18 Hours Silent Power'
    },
    description:
      'Latest 2026 MacBook Air M4 with 16GB standard memory, whisper-quiet design, and effortless all-day battery.'
  },
  {
    id: 'macbook-pro-2025-m4',
    name: 'MacBook Pro 14" M4 (2025)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '512GB • Space Black',
    price: 2350000,
    originalPrice: 2550000,
    rating: 5.0,
    reviews: 64,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 320000 },
    colors: ['Space Black', 'Silver'],
    colorImages: {
      'Space Black': './assets/macbook-spaceblack.jpg',
      Silver: './assets/macbook-pro.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.8,
    boxTheme: 'apple-light',
    image: './assets/macbook-spaceblack.jpg',
    gallery: ['./assets/macbook-spaceblack.jpg', './assets/macbook-pro.jpg'],
    specs: {
      Model: '2025 Edition · Apple M4 Chip',
      Memory: '16GB Unified RAM',
      Display: '14.2" Liquid Retina XDR 120Hz',
      Battery: 'Up to 22 Hours'
    },
    description:
      'Latest 2025 MacBook Pro in matte Space Black or classic Silver — built for heavy development, video editing, and creative workloads.'
  },
  {
    id: 'macbook-air-2024-m3',
    name: 'MacBook Air M3 (2024)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '256GB • Silver / Starlight',
    price: 1580000,
    originalPrice: 1720000,
    rating: 4.9,
    reviews: 57,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 220000, '1TB': 440000 },
    colors: ['Silver', 'Midnight', 'Starlight'],
    colorImages: {
      Silver: './assets/macbook-pro.jpg',
      Midnight: './assets/macbook-spaceblack.jpg',
      Starlight: './assets/macbook-pro.jpg'
    },
    colorFilters: {
      Starlight: 'sepia(0.26) saturate(1.18) brightness(1.03)'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    boxTheme: 'apple-light',
    image: './assets/macbook-pro.jpg',
    gallery: ['./assets/macbook-pro.jpg', './assets/macbook-spaceblack.jpg'],
    specs: {
      Model: '2024 Edition · Apple M3 Chip',
      Memory: '16GB Unified RAM',
      Display: '13.6" Liquid Retina',
      Battery: '18 Hours Silent Battery'
    },
    description:
      'Ultra-thin fanless MacBook Air M3 — tap Silver, Midnight, or Starlight to preview each finish live.'
  },
  {
    id: 'macbook-pro-2023-m2',
    name: 'MacBook Pro 14" M2 Pro (2023)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '512GB • Space Grey',
    price: 1480000,
    originalPrice: 1640000,
    rating: 4.9,
    reviews: 42,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 220000 },
    colors: ['Space Grey', 'Silver'],
    colorImages: {
      'Space Grey': './assets/macbook-spaceblack.jpg',
      Silver: './assets/macbook-pro.jpg'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.26,
    boxTheme: 'apple-light',
    image: './assets/macbook-spaceblack.jpg',
    gallery: ['./assets/macbook-spaceblack.jpg', './assets/macbook-pro.jpg'],
    specs: {
      Model: '2023 Model · Apple M2 Pro',
      Memory: '16GB Unified RAM',
      Display: '14.2" XDR 120Hz'
    },
    description:
      'Clean UK Used 2023 MacBook Pro M2 Pro with low battery cycle count and original MagSafe charger.'
  },
  {
    id: 'macbook-air-2022-m2',
    name: 'MacBook Air M2 (2022)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '256GB • Midnight',
    price: 1080000,
    originalPrice: 1200000,
    rating: 4.9,
    reviews: 61,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 160000 },
    colors: ['Midnight', 'Silver', 'Starlight'],
    colorImages: {
      Midnight: './assets/macbook-spaceblack.jpg',
      Silver: './assets/macbook-pro.jpg',
      Starlight: './assets/macbook-pro.jpg'
    },
    colorFilters: {
      Starlight: 'sepia(0.28) saturate(1.2) brightness(1.03)'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.26,
    boxTheme: 'apple-light',
    image: './assets/macbook-spaceblack.jpg',
    gallery: ['./assets/macbook-spaceblack.jpg', './assets/macbook-pro.jpg'],
    specs: {
      Model: '2022 Model · Apple M2',
      Display: '13.6" Liquid Retina + MagSafe 3'
    },
    description:
      'Modern redesigned MacBook Air M2 — clean, super light, and ready for school or remote work.'
  },
  {
    id: 'macbook-pro-2021-m1-pro',
    name: 'MacBook Pro 14" M1 Pro (2021)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '512GB • Silver',
    price: 1050000,
    originalPrice: 1180000,
    rating: 4.9,
    reviews: 53,
    badge: 'Value Pro',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 170000 },
    colors: ['Silver', 'Space Grey'],
    colorImages: {
      Silver: './assets/macbook-pro.jpg',
      'Space Grey': './assets/macbook-spaceblack.jpg'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.25,
    boxTheme: 'apple-light',
    image: './assets/macbook-pro.jpg',
    gallery: ['./assets/macbook-pro.jpg', './assets/macbook-spaceblack.jpg'],
    specs: {
      Model: '2021 Model · Apple M1 Pro',
      Memory: '16GB Unified RAM',
      Display: '14.2" 120Hz Mini-LED XDR'
    },
    description:
      'Top value pro MacBook for coding, design, and audio production.'
  },
  {
    id: 'macbook-air-2020-m1',
    name: 'MacBook Air M1 (2020)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '256GB • Silver / Gold',
    price: 720000,
    originalPrice: 800000,
    rating: 4.9,
    reviews: 94,
    badge: 'Bestseller',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 120000 },
    colors: ['Silver', 'Space Grey', 'Gold'],
    colorImages: {
      Silver: './assets/macbook-pro.jpg',
      'Space Grey': './assets/macbook-spaceblack.jpg',
      Gold: './assets/macbook-pro.jpg'
    },
    colorFilters: {
      Gold: 'sepia(0.32) saturate(1.3) brightness(1.02)'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.3,
    boxTheme: 'apple-light',
    image: './assets/macbook-pro.jpg',
    gallery: ['./assets/macbook-pro.jpg', './assets/macbook-spaceblack.jpg'],
    specs: {
      Model: '2020 Model · Apple M1 Chip',
      Memory: '8GB Unified RAM',
      Battery: 'Up to 15 Hours Tested'
    },
    description:
      'Fast, silent, and ultra-reliable M1 MacBook Air with great battery life.'
  },
  {
    id: 'macbook-pro-2019-i9',
    name: 'MacBook Pro 16" Core i9 (2019)',
    brand: 'Apple',
    category: 'laptops',
    subtitle: '512GB • Space Grey',
    price: 580000,
    originalPrice: 660000,
    rating: 4.7,
    reviews: 38,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    shopOnly: true,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 105000 },
    colors: ['Space Grey', 'Silver'],
    colorImages: {
      'Space Grey': './assets/macbook-spaceblack.jpg',
      Silver: './assets/macbook-pro.jpg'
    },
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/macbook-spaceblack.jpg',
    gallery: ['./assets/macbook-spaceblack.jpg', './assets/macbook-pro.jpg'],
    specs: {
      Model: '2019 Model · Intel Core i9 · 16GB RAM',
      Graphics: 'AMD Radeon Pro 5300M 4GB',
      Display: '16" Retina + Touch Bar'
    },
    description:
      'Large 16-inch Retina MacBook Pro with dedicated Radeon graphics — supports macOS & Windows.'
  },

  /* HP Laptops (4 Models — Top 2 on Mac & Laptops, All 4 in Shop!) */
  {
    id: 'hp-spectre-x360-14',
    name: 'HP Spectre x360 14 OLED',
    brand: 'HP',
    category: 'laptops',
    subtitle: '512GB • Nightfall Black',
    price: 1380000,
    originalPrice: 1520000,
    rating: 4.9,
    reviews: 39,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 140000 },
    colors: ['Nightfall Black', 'Natural Silver'],
    colorImages: {
      'Nightfall Black': './assets/hp-spectre.jpg',
      'Natural Silver': './assets/hp-elitebook-silver.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.72,
    boxTheme: 'pro-dark',
    image: './assets/hp-spectre.jpg',
    gallery: ['./assets/hp-spectre.jpg', './assets/hp-elitebook-silver.jpg'],
    specs: {
      Processor: 'Intel Core Ultra 7 · 16GB RAM',
      Display: '14" 2.8K OLED 360° Touchscreen'
    },
    description:
      'Premium 2-in-1 convertible HP Spectre with OLED touch display and sleek aluminum chassis.'
  },
  {
    id: 'hp-elitebook-840-g10',
    name: 'HP EliteBook 840 G10',
    brand: 'HP',
    category: 'laptops',
    subtitle: '512GB • Brushed Silver',
    price: 680000,
    originalPrice: 760000,
    rating: 4.9,
    reviews: 91,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '256GB': -50000, '512GB': 0, '1TB': 90000 },
    colors: ['Brushed Silver', 'Dark Slate'],
    colorImages: {
      'Brushed Silver': './assets/hp-elitebook-silver.jpg',
      'Dark Slate': './assets/hp-spectre.jpg'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.35,
    boxTheme: 'pro-light',
    image: './assets/hp-elitebook-silver.jpg',
    gallery: ['./assets/hp-elitebook-silver.jpg', './assets/hp-spectre.jpg'],
    specs: {
      Processor: 'Intel Core i7 13th Gen · 16GB RAM',
      Display: '14" Full HD+ Anti-Glare IPS',
      Keyboard: 'Backlit Keyboard + Original Type-C Charger'
    },
    description:
      'Brushed aluminum HP EliteBook 840 G10 — crisp backlit keyboard and dependable all-day battery.'
  },
  {
    id: 'hp-elitebook-840-g8',
    name: 'HP EliteBook 840 G8 Core i7',
    brand: 'HP',
    category: 'laptops',
    subtitle: '512GB • Brushed Silver',
    price: 485000,
    originalPrice: 540000,
    rating: 4.9,
    reviews: 104,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    shopOnly: true,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '256GB': -40000, '512GB': 0, '1TB': 80000 },
    colors: ['Brushed Silver'],
    colorImages: { 'Brushed Silver': './assets/hp-elitebook-silver.jpg' },
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/hp-elitebook-silver.jpg',
    gallery: ['./assets/hp-elitebook-silver.jpg'],
    specs: {
      Processor: 'Intel Core i7 11th Gen · 16GB RAM',
      Display: '14" Full HD IPS · Bang & Olufsen Audio'
    },
    description:
      'Nigeria’s favorite office & coding ultrabook — super clean UK Used with strong battery health.'
  },
  {
    id: 'hp-probook-450-g7',
    name: 'HP ProBook 450 G7 Core i5',
    brand: 'HP',
    category: 'laptops',
    subtitle: '256GB • Silver Aluminum',
    price: 340000,
    originalPrice: 385000,
    rating: 4.7,
    reviews: 63,
    badge: 'Budget Pick',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    shopOnly: true,
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 40000 },
    colors: ['Silver'],
    colorImages: { Silver: './assets/hp-elitebook-silver.jpg' },
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/hp-elitebook-silver.jpg',
    gallery: ['./assets/hp-elitebook-silver.jpg'],
    specs: {
      Processor: 'Intel Core i5 10th Gen · 8GB/16GB RAM',
      Display: '15.6" Full HD with Numeric Keypad'
    },
    description:
      'Affordable, solid 15.6-inch HP laptop for students, accounting, and everyday business tasks.'
  },

  /* Dell Laptops (4 Models — Top 2 on Mac & Laptops, All 4 in Shop!) */
  {
    id: 'dell-xps-15-oled',
    name: 'Dell XPS 15 OLED',
    brand: 'Dell',
    category: 'laptops',
    subtitle: '512GB • Platinum Silver',
    price: 1450000,
    originalPrice: 1620000,
    rating: 4.9,
    reviews: 48,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 140000 },
    colors: ['Platinum Silver', 'Graphite'],
    colorImages: {
      'Platinum Silver': './assets/dell-xps.jpg',
      Graphite: './assets/lenovo-thinkpad.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.72,
    boxTheme: 'pro-dark',
    image: './assets/dell-xps.jpg',
    gallery: ['./assets/dell-xps.jpg'],
    specs: {
      Processor: 'Intel Core i7 / Ultra 7 · 16GB RAM',
      Display: '15.6" InfinityEdge OLED Touch',
      Graphics: 'NVIDIA GeForce RTX 4050'
    },
    description:
      'Machined silver Dell XPS 15 built for designers, architects, video editors, and power users.'
  },
  {
    id: 'dell-latitude-7430',
    name: 'Dell Latitude 7430 Core i7',
    brand: 'Dell',
    category: 'laptops',
    subtitle: '512GB • Matte Silver',
    price: 540000,
    originalPrice: 610000,
    rating: 4.8,
    reviews: 76,
    badge: 'Value',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '256GB': -45000, '512GB': 0, '1TB': 85000 },
    colors: ['Matte Silver', 'Carbon Black'],
    colorImages: {
      'Matte Silver': './assets/dell-xps.jpg',
      'Carbon Black': './assets/lenovo-thinkpad.jpg'
    },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.35,
    boxTheme: 'pro-light',
    image: './assets/dell-xps.jpg',
    gallery: ['./assets/dell-xps.jpg'],
    specs: {
      Processor: 'Intel Core i7 12th Gen · 16GB RAM',
      Display: '14" Full HD ComfortView Plus'
    },
    description:
      'Slim, super-fast Dell Latitude 7430 ideal for software engineers, students, and executives.'
  },
  {
    id: 'dell-latitude-5420',
    name: 'Dell Latitude 5420 Core i5',
    brand: 'Dell',
    category: 'laptops',
    subtitle: '256GB • Silver Grey',
    price: 385000,
    originalPrice: 435000,
    rating: 4.8,
    reviews: 82,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    shopOnly: true,
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 45000 },
    colors: ['Silver Grey'],
    colorImages: { 'Silver Grey': './assets/dell-xps.jpg' },
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/dell-xps.jpg',
    gallery: ['./assets/dell-xps.jpg'],
    specs: {
      Processor: 'Intel Core i5 11th Gen · 16GB RAM',
      Display: '14" Full HD IPS · Backlit Keyboard'
    },
    description:
      'Clean UK Used Dell Latitude 5420 with 16GB RAM and fast NVMe SSD.'
  },
  {
    id: 'dell-latitude-7490',
    name: 'Dell Latitude 7490 Core i7',
    brand: 'Dell',
    category: 'laptops',
    subtitle: '256GB • Matte Black',
    price: 285000,
    originalPrice: 325000,
    rating: 4.7,
    reviews: 95,
    badge: 'Budget Pick',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    shopOnly: true,
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 35000 },
    colors: ['Matte Black'],
    colorImages: { 'Matte Black': './assets/lenovo-thinkpad.jpg' },
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/lenovo-thinkpad.jpg',
    gallery: ['./assets/lenovo-thinkpad.jpg'],
    specs: {
      Processor: 'Intel Core i7 8th Gen · 8GB/16GB RAM',
      Display: '14" Full HD Anti-Glare'
    },
    description:
      'Dependable, budget-friendly Dell Latitude Core i7 laptop — tested and ready out of the box.'
  },

  /* Lenovo Laptops (2 Models) */
  {
    id: 'lenovo-thinkpad-x1',
    name: 'Lenovo ThinkPad X1 Carbon G11',
    brand: 'Lenovo',
    category: 'laptops',
    subtitle: '512GB • Carbon Black',
    price: 920000,
    originalPrice: 1050000,
    rating: 4.9,
    reviews: 54,
    badge: 'Executive',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '512GB',
    storageDelta: { '512GB': 0, '1TB': 110000 },
    colors: ['Carbon Black'],
    colorImages: { 'Carbon Black': './assets/lenovo-thinkpad.jpg' },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.35,
    boxTheme: 'pro-dark',
    image: './assets/lenovo-thinkpad.jpg',
    gallery: ['./assets/lenovo-thinkpad.jpg'],
    specs: {
      Processor: 'Intel Core i7 13th Gen · 16GB RAM',
      Weight: '1.12 kg Carbon-Fiber Body'
    },
    description:
      'Featherweight carbon-fiber executive ultrabook with legendary ThinkPad keyboard feel.'
  },
  {
    id: 'lenovo-thinkpad-t14',
    name: 'Lenovo ThinkPad T14 Core i5',
    brand: 'Lenovo',
    category: 'laptops',
    subtitle: '256GB • Matte Black',
    price: 395000,
    originalPrice: 445000,
    rating: 4.8,
    reviews: 47,
    badge: 'Value',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    shopOnly: true,
    storages: ['256GB', '512GB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 45000 },
    colors: ['Matte Black'],
    colorImages: { 'Matte Black': './assets/lenovo-thinkpad.jpg' },
    conditions: ['UK Used'],
    defaultCondition: 'UK Used',
    image: './assets/lenovo-thinkpad.jpg',
    gallery: ['./assets/lenovo-thinkpad.jpg'],
    specs: {
      Processor: 'Intel Core i5 11th Gen · 16GB RAM',
      Display: '14" Full HD IPS · Spill-Resistant Keyboard'
    },
    description:
      'Rugged business-grade Lenovo ThinkPad T14 built to run fast all day.'
  },

  /* ===================== IPADS (Apple iPad Pro M5, Pro M4, Air M3, 11th Gen) ===================== */
  {
    id: 'ipad-pro-13-m5',
    name: 'Apple iPad Pro 13" M5 (2026)',
    brand: 'Apple',
    category: 'ipads',
    subtitle: '256GB • Space Black • Tandem OLED',
    price: 1620000,
    originalPrice: 1760000,
    rating: 5.0,
    reviews: 31,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: true,
    hotDeal: true,
    newArrival: true,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 240000, '1TB': 490000 },
    colors: ['Space Black', 'Silver'],
    colorImages: {
      'Space Black': './assets/ipad-pro.jpg',
      Silver: './assets/ipad-air.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.8,
    boxTheme: 'apple-dark',
    image: './assets/ipad-pro.jpg',
    gallery: ['./assets/ipad-pro.jpg', './assets/ipad-air.jpg'],
    specs: {
      Display: '13" Ultra Retina XDR Tandem OLED 120Hz',
      Chip: 'Apple M5 Chip · Apple Pencil Pro Ready',
      Connectivity: 'Wi-Fi 7 + Optional 5G Cellular',
      Warranty: '12 Months Official + Zubby Teck Care'
    },
    description:
      'Ultra-thin flagship iPad Pro built for illustrators, video editors, architects, and mobile executives — available Brand New sealed or clean UK Used.'
  },
  {
    id: 'ipad-pro-11-m4',
    name: 'Apple iPad Pro 11" M4',
    brand: 'Apple',
    category: 'ipads',
    subtitle: '256GB • Space Black • ProMotion',
    price: 1350000,
    originalPrice: 1480000,
    rating: 4.9,
    reviews: 44,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    hotDeal: true,
    newArrival: false,
    storages: ['256GB', '512GB', '1TB'],
    defaultStorage: '256GB',
    storageDelta: { '256GB': 0, '512GB': 210000, '1TB': 440000 },
    colors: ['Space Black', 'Silver'],
    colorImages: {
      'Space Black': './assets/ipad-pro.jpg',
      Silver: './assets/ipad-air.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    boxTheme: 'apple-dark',
    image: './assets/ipad-pro.jpg',
    gallery: ['./assets/ipad-pro.jpg', './assets/ipad-air.jpg'],
    specs: {
      Display: '11" Ultra Retina XDR OLED 120Hz',
      Chip: 'Apple M4 Chip',
      Camera: '12MP Pro Camera + LiDAR Scanner'
    },
    description:
      'Compact 11-inch OLED iPad Pro with desktop-class M4 performance and razor-thin aluminum build.'
  },
  {
    id: 'ipad-air-11-m3',
    name: 'Apple iPad Air 11" (M3)',
    brand: 'Apple',
    category: 'ipads',
    subtitle: '128GB • Sky Blue / Starlight',
    price: 780000,
    originalPrice: 860000,
    rating: 4.9,
    reviews: 58,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: true,
    hotDeal: true,
    newArrival: true,
    storages: ['128GB', '256GB', '512GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 120000, '512GB': 270000 },
    colors: ['Sky Blue', 'Starlight', 'Space Grey'],
    colorImages: {
      'Sky Blue': './assets/ipad-air.jpg',
      Starlight: './assets/ipad-air.jpg',
      'Space Grey': './assets/ipad-pro.jpg'
    },
    colorFilters: {
      Starlight: 'sepia(0.24) saturate(1.15) brightness(1.03)'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.77,
    boxTheme: 'apple-light',
    image: './assets/ipad-air.jpg',
    gallery: ['./assets/ipad-air.jpg', './assets/ipad-pro.jpg'],
    specs: {
      Display: '11" Liquid Retina Display',
      Chip: 'Apple M3 Chip · Touch ID',
      Support: 'Works with Magic Keyboard & Apple Pencil'
    },
    description:
      'Best-selling iPad Air powered by Apple M3 — crisp Liquid Retina screen, light aluminum design, and great battery life.'
  },
  {
    id: 'ipad-11th-gen-a16',
    name: 'Apple iPad (11th Gen · A16)',
    brand: 'Apple',
    category: 'ipads',
    subtitle: '128GB • Silver / Blue',
    price: 585000,
    originalPrice: 650000,
    rating: 4.8,
    reviews: 71,
    badge: 'Value',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    hotDeal: true,
    newArrival: true,
    storages: ['128GB', '256GB'],
    defaultStorage: '128GB',
    storageDelta: { '128GB': 0, '256GB': 115000 },
    colors: ['Silver', 'Sky Blue'],
    colorImages: {
      Silver: './assets/ipad-air.jpg',
      'Sky Blue': './assets/ipad-air.jpg'
    },
    colorFilters: {
      Silver: 'saturate(0.3) brightness(1.05)'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.76,
    boxTheme: 'apple-light',
    image: './assets/ipad-air.jpg',
    gallery: ['./assets/ipad-air.jpg'],
    specs: {
      Display: '10.9" All-Screen Liquid Retina',
      Chip: 'Apple A16 Bionic · USB-C',
      Camera: '12MP Landscape Center Stage Camera'
    },
    description:
      'All-screen everyday iPad ideal for university study, note-taking, Netflix, and creative drawing.'
  },

  /* ===================== AUDIO (Oraimo, itel, Apple, Sony — Rich Selection!) ===================== */
  {
    id: 'oraimo-freepods-4',
    name: 'Oraimo FreePods 4 (ANC)',
    brand: 'Oraimo',
    category: 'audio',
    subtitle: 'Active Noise Cancellation • Black',
    price: 38000,
    originalPrice: 45000,
    rating: 4.9,
    reviews: 128,
    badge: 'Popular',
    badgeType: 'orange',
    flagship: false,
    trending: true,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Midnight Black', 'Nebula Blue'],
    colorImages: {
      'Midnight Black': './assets/oraimo-freepods-photo.jpg',
      'Nebula Blue': './assets/oraimo-freepods-photo.jpg'
    },
    colorFilters: {
      'Nebula Blue': 'hue-rotate(190deg) saturate(1.25)'
    },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'oraimo-dark',
    image: './assets/oraimo-freepods-photo.jpg',
    gallery: ['./assets/oraimo-freepods-photo.jpg'],
    specs: {
      ANC: '30dB Active Noise Cancellation + Transparency',
      Battery: 'Up to 35.5 Hours Playtime (Fast Charge)',
      Waterproof: 'IPX5 Sweat & Splash Resistant'
    },
    description:
      'Original Oraimo FreePods 4 with deep HavyBass, active noise cancellation, and 35-hour battery.'
  },
  {
    id: 'oraimo-spacepods',
    name: 'Oraimo SpacePods Wireless Earbuds',
    brand: 'Oraimo',
    category: 'audio',
    subtitle: 'HavyBass • Clear Calls • Black',
    price: 24000,
    originalPrice: 29000,
    rating: 4.8,
    reviews: 84,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Space Black', 'Pearl White'],
    colorImages: {
      'Space Black': './assets/oraimo-freepods-photo.jpg',
      'Pearl White': './assets/itel-budsace-photo.jpg'
    },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'oraimo-dark',
    image: './assets/oraimo-freepods-photo.jpg',
    gallery: ['./assets/oraimo-freepods-photo.jpg'],
    specs: {
      Sound: 'Signature Oraimo HavyBass + 4-Mic ENC Calls',
      Battery: '30 Hours Total Playtime'
    },
    description:
      'Punchy bass, clear call microphones, and fast Type-C charging at a pocket-friendly price.'
  },
  {
    id: 'itel-budsace',
    name: 'itel BudsAce Wireless Earbuds',
    brand: 'itel',
    category: 'audio',
    subtitle: '35-Hr Battery • Compact Case',
    price: 14500,
    originalPrice: 18000,
    rating: 4.7,
    reviews: 96,
    badge: 'Budget Pick',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Glossy White', 'Midnight Black'],
    colorImages: {
      'Glossy White': './assets/itel-budsace-photo.jpg',
      'Midnight Black': './assets/oraimo-freepods-photo.jpg'
    },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'apple-light',
    image: './assets/itel-budsace-photo.jpg',
    gallery: ['./assets/itel-budsace-photo.jpg'],
    specs: {
      Battery: 'Up to 35 Hours Total Playtime',
      Bluetooth: 'Bluetooth 5.3 Low-Latency Mode',
      Charging: 'USB-C Fast Charge'
    },
    description:
      'Original itel BudsAce — reliable everyday wireless earbuds with loud clear audio and 35-hour battery.'
  },
  {
    id: 'itel-t11-pro',
    name: 'itel T11 Pro True Wireless Buds',
    brand: 'itel',
    category: 'audio',
    subtitle: 'Compact Everyday Earbuds • White',
    price: 11500,
    originalPrice: 14000,
    rating: 4.6,
    reviews: 67,
    badge: 'Value',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['White', 'Black'],
    colorImages: {
      White: './assets/itel-budsace-photo.jpg',
      Black: './assets/oraimo-freepods-photo.jpg'
    },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'apple-light',
    image: './assets/itel-budsace-photo.jpg',
    gallery: ['./assets/itel-budsace-photo.jpg'],
    specs: {
      Bluetooth: 'Bluetooth 5.3 Instant Pair',
      Battery: '24 Hours with Charging Case'
    },
    description:
      'Ultra-affordable original itel wireless earbuds for music, podcasts, and voice calls.'
  },
  {
    id: 'airpods-pro-2',
    name: 'AirPods Pro 2 (USB-C)',
    brand: 'Apple',
    category: 'audio',
    subtitle: 'Adaptive ANC • MagSafe USB-C',
    price: 285000,
    originalPrice: 325000,
    rating: 4.9,
    reviews: 72,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['White'],
    colorImages: { White: './assets/audio-bundle.jpg' },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.72,
    boxTheme: 'apple-light',
    image: './assets/audio-bundle.jpg',
    gallery: ['./assets/audio-bundle.jpg'],
    specs: {
      Chip: 'Apple H2 Audio Chip · Adaptive ANC',
      Case: 'MagSafe USB-C Precision Find My',
      Battery: 'Up to 30 Hours Listening'
    },
    description:
      'Authentic Apple AirPods Pro 2 with active noise cancellation and crisp call isolation.'
  },
  {
    id: 'airpods-4-anc',
    name: 'AirPods 4 (ANC)',
    brand: 'Apple',
    category: 'audio',
    subtitle: 'Open-Ear ANC • USB-C',
    price: 215000,
    originalPrice: 245000,
    rating: 4.8,
    reviews: 33,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['White'],
    colorImages: { White: './assets/audio-bundle.jpg' },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'apple-light',
    image: './assets/audio-bundle.jpg',
    gallery: ['./assets/audio-bundle.jpg'],
    specs: {
      Chip: 'Apple H2 · Spatial Audio',
      Resistance: 'IP54 Dust & Sweat Resistant'
    },
    description:
      'Lightweight open-fit AirPods 4 with Active Noise Cancellation and USB-C charging.'
  },
  {
    id: 'sony-wh1000xm5',
    name: 'Sony WH-1000XM5 Headphones',
    brand: 'Sony',
    category: 'audio',
    subtitle: 'Flagship Over-Ear ANC • Silver / Black',
    price: 395000,
    originalPrice: 450000,
    rating: 4.9,
    reviews: 46,
    badge: 'Studio',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Platinum Silver', 'Midnight Black'],
    colorImages: {
      'Platinum Silver': './assets/audio-bundle.jpg',
      'Midnight Black': './assets/audio-bundle.jpg'
    },
    colorFilters: {
      'Midnight Black': 'brightness(0.75) contrast(1.2)'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.74,
    boxTheme: 'pro-dark',
    image: './assets/audio-bundle.jpg',
    gallery: ['./assets/audio-bundle.jpg'],
    specs: {
      ANC: 'Industry-Leading 8-Mic Noise Cancellation',
      Battery: '30 Hours + Quick Charge'
    },
    description:
      'Studio-grade Sony wireless headphones with multipoint pairing for laptop + phone together.'
  },

  /* ===================== GAMING (PS5, PS4 Pro, DualSense, HyperX, ASUS ROG — NO GTA!) ===================== */
  {
    id: 'ps5-slim-1tb',
    name: 'PlayStation 5 Slim (1TB Disc Edition)',
    brand: 'Sony',
    category: 'gaming',
    subtitle: '1TB SSD • 1× DualSense Controller',
    price: 860000,
    originalPrice: 940000,
    rating: 5.0,
    reviews: 58,
    badge: 'Popular',
    badgeType: 'orange',
    flagship: false,
    trending: true,
    storages: ['1TB'],
    defaultStorage: '1TB',
    colors: ['Glacier White'],
    colorImages: { 'Glacier White': './assets/ps5-slim-photo.jpg' },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.8,
    boxTheme: 'ps5-blue',
    image: './assets/ps5-slim-photo.jpg',
    gallery: ['./assets/ps5-slim-photo.jpg', './assets/gaming-controller.jpg'],
    specs: {
      Storage: '1TB Ultra-High-Speed NVMe SSD',
      Output: '4K 120Hz Ray Tracing HDR Gaming',
      Included: 'PS5 Slim Console + DualSense Controller + HDMI 2.1 Cable',
      Options: 'Brand New Sealed (With Retail Carton) or Clean UK Used'
    },
    description:
      'Original Sony PlayStation 5 Slim 1TB Disc Edition — choose Brand New sealed with retail carton (₦860,000) or clean UK Used (₦690,000).'
  },
  {
    id: 'ps4-pro-1tb',
    name: 'PlayStation 4 Pro (1TB)',
    brand: 'Sony',
    category: 'gaming',
    subtitle: '1TB HDD • 4K HDR • 1× DualShock 4',
    price: 340000,
    originalPrice: 385000,
    rating: 4.8,
    reviews: 74,
    badge: 'Hot Deal',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '1TB',
    storageDelta: { '512GB': -40000, '1TB': 0 },
    colors: ['Jet Black'],
    colorImages: { 'Jet Black': './assets/ps4-pro-photo.jpg' },
    conditions: ['UK Used', 'Brand New'],
    defaultCondition: 'UK Used',
    brandNewFactor: 1.32,
    boxTheme: 'ps5-blue',
    image: './assets/ps4-pro-photo.jpg',
    gallery: ['./assets/ps4-pro-photo.jpg'],
    specs: {
      Storage: '1TB Hard Drive · 4K HDR Gaming',
      Included: 'PS4 Pro Console + Original DualShock 4 + Power & HDMI Cables',
      Status: 'Quiet Fan · Clean Tested Console'
    },
    description:
      'Clean UK Used PlayStation 4 Pro 1TB tested for quiet cooling and smooth gameplay — ready to plug and play.'
  },
  {
    id: 'dualsense-ps5-controller',
    name: 'DualSense PS5 Wireless Controller',
    brand: 'Sony',
    category: 'gaming',
    subtitle: 'Original Sony • Haptic Feedback',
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
    colors: ['White', 'Midnight Black', 'Cobalt Blue'],
    colorImages: {
      White: './assets/gaming-controller.jpg',
      'Midnight Black': './assets/gaming-controller.jpg',
      'Cobalt Blue': './assets/gaming-controller.jpg'
    },
    colorFilters: {
      'Midnight Black': 'brightness(0.68) contrast(1.25)',
      'Cobalt Blue': 'hue-rotate(195deg) saturate(1.45)'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.72,
    boxTheme: 'ps5-blue',
    image: './assets/gaming-controller.jpg',
    gallery: ['./assets/gaming-controller.jpg'],
    specs: {
      Compatibility: 'PS5, PC, Mac & Mobile',
      Features: 'Adaptive Triggers & Haptic Feedback'
    },
    description:
      '100% original Sony DualSense controller — zero stick drift, crisp adaptive triggers.'
  },
  {
    id: 'hyperx-cloud-ii',
    name: 'HyperX Cloud II Gaming Headset',
    brand: 'HyperX',
    category: 'gaming',
    subtitle: '7.1 Surround • Detachable Mic',
    price: 95000,
    originalPrice: 112000,
    rating: 4.8,
    reviews: 37,
    badge: 'Gaming',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Black / Red', 'Gunmetal'],
    colorImages: {
      'Black / Red': './assets/audio-bundle.jpg',
      Gunmetal: './assets/audio-bundle.jpg'
    },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'pro-dark',
    image: './assets/audio-bundle.jpg',
    gallery: ['./assets/audio-bundle.jpg'],
    specs: {
      Audio: '53mm Drivers · 7.1 Virtual Surround',
      Compatibility: 'PS5, PS4, PC, Xbox & Mobile'
    },
    description:
      'Comfortable memory-foam gaming headset with clear team chat microphone.'
  },
  {
    id: 'asus-rog-zephyrus-g14',
    name: 'ASUS ROG Zephyrus G14 RTX 4060',
    brand: 'ASUS',
    category: 'gaming',
    subtitle: '1TB • Ryzen 9 • RTX 4060',
    price: 1880000,
    originalPrice: 2080000,
    rating: 4.9,
    reviews: 31,
    badge: 'RTX Gaming',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['512GB', '1TB'],
    defaultStorage: '1TB',
    storageDelta: { '512GB': -120000, '1TB': 0 },
    colors: ['Eclipse Grey', 'Moonlight White'],
    colorImages: {
      'Eclipse Grey': './assets/asus-rog-gaming.jpg',
      'Moonlight White': './assets/macbook-pro.jpg'
    },
    conditions: ['Brand New', 'UK Used'],
    defaultCondition: 'Brand New',
    ukUsedFactor: 0.78,
    boxTheme: 'pro-dark',
    image: './assets/asus-rog-gaming.jpg',
    gallery: ['./assets/asus-rog-gaming.jpg'],
    specs: {
      Processor: 'AMD Ryzen 9 · 16GB RAM',
      Graphics: 'NVIDIA GeForce RTX 4060 8GB',
      Display: '14" 3K OLED 120Hz'
    },
    description:
      'Portable CNC aluminum gaming & 3D rendering laptop built for smooth frame rates.'
  },

  /* ===================== ACCESSORIES (Anker, Oraimo, Apple — Rich Everyday Selection!) ===================== */
  {
    id: 'zubby-140w-gan-kit',
    name: 'Anker 140W GaN Fast Power Kit',
    brand: 'Anker',
    category: 'accessories',
    subtitle: '140W Charger • 7-in-1 Hub • Cable',
    price: 115000,
    originalPrice: 138000,
    rating: 4.9,
    reviews: 69,
    badge: 'Popular',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Matte Black', 'Titanium Silver'],
    colorImages: {
      'Matte Black': './assets/tech-accessories.jpg',
      'Titanium Silver': './assets/tech-accessories.jpg'
    },
    colorFilters: { 'Titanium Silver': 'brightness(1.12) saturate(0.8)' },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'pro-light',
    image: './assets/tech-accessories.jpg',
    gallery: ['./assets/tech-accessories.jpg'],
    specs: {
      Output: '140W USB-C PD 3.1 (MacBook + iPhone)',
      Protection: 'Built-in Voltage & Surge Guard'
    },
    description:
      'Fast-charge your laptop and smartphone safely at the same time with built-in surge protection.'
  },
  {
    id: 'oraimo-powerbank-20k',
    name: 'Oraimo Traveler 20,000mAh Power Bank',
    brand: 'Oraimo',
    category: 'accessories',
    subtitle: '20,000mAh • 22.5W AniFast Charge',
    price: 26500,
    originalPrice: 32000,
    rating: 4.9,
    reviews: 142,
    badge: 'Bestseller',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Black'],
    colorImages: { Black: './assets/tech-accessories.jpg' },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'oraimo-dark',
    image: './assets/tech-accessories.jpg',
    gallery: ['./assets/tech-accessories.jpg'],
    specs: {
      Capacity: '20,000mAh (4–5 Full Phone Charges)',
      Ports: 'USB-C PD + Dual USB-A + Built-in LED Torch'
    },
    description:
      'Dependable 20,000mAh Oraimo backup power bank with fast charging and multi-device ports.'
  },
  {
    id: 'apple-20w-charger',
    name: 'Apple 20W Original USB-C Charger + Cable',
    brand: 'Apple',
    category: 'accessories',
    subtitle: 'Genuine 20W Fast Adapter • Braided Cable',
    price: 28000,
    originalPrice: 35000,
    rating: 4.9,
    reviews: 118,
    badge: 'Essential',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['White'],
    colorImages: { White: './assets/tech-accessories.jpg' },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'apple-light',
    image: './assets/tech-accessories.jpg',
    gallery: ['./assets/tech-accessories.jpg'],
    specs: {
      Output: '20W Power Delivery (0–50% in 30 mins)',
      Compatibility: 'All iPhone Models & iPads'
    },
    description:
      'Protect your iPhone battery health with a 100% genuine Apple 20W fast charging brick and cable.'
  },
  {
    id: 'magsafe-10k-powerbank',
    name: 'Anker MagSafe 10,000mAh Power Bank',
    brand: 'Anker',
    category: 'accessories',
    subtitle: 'Qi2 Magnetic Snap • 20W USB-C',
    price: 54000,
    originalPrice: 64000,
    rating: 4.8,
    reviews: 41,
    badge: 'New',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Titanium Grey', 'Obsidian Black'],
    colorImages: {
      'Titanium Grey': './assets/tech-accessories.jpg',
      'Obsidian Black': './assets/tech-accessories.jpg'
    },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'pro-light',
    image: './assets/tech-accessories.jpg',
    gallery: ['./assets/tech-accessories.jpg'],
    specs: {
      Capacity: '10,000mAh Slim Alloy',
      Charging: '15W MagSafe Snap + 20W Wired PD'
    },
    description:
      'Snap straight onto the back of your iPhone 12–18 for sleek cable-free fast charging.'
  },
  {
    id: 'usbc-7in1-hub',
    name: 'Anker 7-in-1 Aluminum USB-C Hub',
    brand: 'Anker',
    category: 'accessories',
    subtitle: '4K HDMI • 100W Pass-Through • SD/USB',
    price: 32000,
    originalPrice: 39000,
    rating: 4.8,
    reviews: 55,
    badge: 'Laptop Gear',
    badgeType: 'dark',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Space Grey'],
    colorImages: { 'Space Grey': './assets/tech-accessories.jpg' },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'pro-light',
    image: './assets/tech-accessories.jpg',
    gallery: ['./assets/tech-accessories.jpg'],
    specs: {
      Ports: '4K HDMI, 100W PD, 3× USB 3.0, SD & MicroSD',
      Compatibility: 'MacBook, Dell XPS, HP & Lenovo USB-C'
    },
    description:
      'Expand your MacBook or ultrabook ports cleanly in one brushed aluminum hub.'
  },
  {
    id: 'laptop-sleeve-mouse-kit',
    name: 'Laptop Sleeve & Silent Wireless Mouse Kit',
    brand: 'Anker',
    category: 'accessories',
    subtitle: '13"–16" Shockproof Bag + Dual-Mode Mouse',
    price: 22000,
    originalPrice: 28000,
    rating: 4.8,
    reviews: 62,
    badge: 'Bundle',
    badgeType: 'orange',
    flagship: false,
    trending: false,
    storages: ['Standard'],
    defaultStorage: 'Standard',
    colors: ['Charcoal Grey', 'Midnight Black'],
    colorImages: {
      'Charcoal Grey': './assets/tech-accessories.jpg',
      'Midnight Black': './assets/tech-accessories.jpg'
    },
    conditions: ['Brand New'],
    defaultCondition: 'Brand New',
    boxTheme: 'pro-light',
    image: './assets/tech-accessories.jpg',
    gallery: ['./assets/tech-accessories.jpg'],
    specs: {
      Protection: 'Water-Resistant Padded Microfiber Interior',
      Mouse: 'Bluetooth + 2.4GHz Rechargeable Silent Mouse'
    },
    description:
      'Keep your MacBook, HP, or Dell protected daily with a padded sleeve and silent wireless mouse.'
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
    product: 'HP EliteBook 840 G10',
    text: 'Honest pricing and very clean laptop condition. Battery lasts long, original charger came with it, and customer care followed up after delivery.'
  },
  {
    name: 'Ngozi Eze',
    role: 'Lagos',
    product: 'PlayStation 5 Slim (1TB)',
    text: 'Ordered a Brand New sealed PS5 Slim and Oraimo FreePods 4. Easy communication on WhatsApp, fast shipping, and zero stories.'
  }
];

window.ZUBBY_FAQS = [
  {
    q: 'Are Zubby Teck laptops, phones, and consoles original?',
    a: 'Yes. Every laptop, iPhone, Samsung phone, PS5/PS4 console, and audio accessory sold at Zubby Teck is carefully inspected for original parts, clean battery health, and full reliability before delivery.'
  },
  {
    q: 'How does Pay on Delivery (Owerri) work?',
    a: 'Customers in Owerri can select Pay on Delivery (Owerri) at checkout or choose Pickup at Zubby Teck Store to inspect their device physically before paying.'
  },
  {
    q: 'Can I order from Lagos, Abuja, Port Harcourt, or other states?',
    a: 'Yes. Place your order through WhatsApp (09013007188) or Standard Delivery at checkout. We show you the exact device on video if requested and send it securely to your city within 1–5 days.'
  },
  {
    q: 'What is the difference between Brand New and UK Used?',
    a: 'Brand New devices come factory sealed in their original retail carton with full warranty. UK Used devices are clean, carefully graded foreign-used units (device only, no carton) at a lower price with strong battery life and Zubby Teck store warranty.'
  }
];

window.formatNaira = function formatNaira(amount) {
  return '₦' + Number(amount).toLocaleString('en-NG');
};
