/**
 * ZUBBY TECK — Product Catalog, Store Info, Reviews & Deals
 * Focus: Verified Laptops (Apple, Dell, HP, Lenovo, ASUS) & Flagship Smartphones (iPhone, Samsung)
 * Currency: Nigerian Naira (₦ / NGN)
 */

window.ZUBBY_STORE = {
  name: 'ZUBBY TECK',
  tagline: "Nigeria's Trusted Destination for Verified Laptops & Flagship Phones",
  phoneDisplay: '+234 812 450 9821',
  phoneRaw: '2348124509821',
  email: 'sales@zubbyteck.com',
  location: 'Suite 14, Otigba Tech Plaza, Computer Village, Ikeja, Lagos',
  hours: 'Mon – Sat: 8:30 AM – 7:00 PM WAT',
  deliveryNotice: 'Same-Day Delivery in Lagos • 24–48hrs Nationwide (Abuja, PH, Enugu & 36 States)',
  warrantyNotice: 'Up to 12 Months Zubby Verified Hardware Warranty'
};

window.ZUBBY_PRODUCTS = [
  {
    id: 'macbook-pro-14-m4',
    name: 'MacBook Pro 14" M4',
    brand: 'Apple',
    category: 'laptops',
    tags: ['Pro Laptops', 'Apple MacBook', 'Ultra-portables'],
    subtitle: 'M4 Chip · 16GB RAM · 512GB SSD · Silver',
    price: 2450000,
    originalPrice: 2680000,
    rating: 5.0,
    reviews: 64,
    badge: 'Top Rated',
    featured: true,
    deal: true,
    condition: 'Brand New Sealed',
    warranty: '12 Months Apple + Zubby Care',
    image: './assets/macbook-pro.jpg',
    specs: {
      Processor: 'Apple M4 10-Core CPU / 10-Core GPU',
      Memory: '16GB Unified Memory',
      Storage: '512GB Ultra-Fast NVMe SSD',
      Display: '14.2" Liquid Retina XDR (120Hz ProMotion)',
      Battery: 'Up to 22 Hours Video Playback',
      Ports: '3× Thunderbolt 4, HDMI, SDXC, MagSafe 3'
    },
    description:
      'Engineered for Nigerian software developers, creatives, video editors, and executives. Every MacBook Pro sold by Zubby Teck is 100% serial-verified authentic with full battery health and nationwide insured dispatch.'
  },
  {
    id: 'dell-xps-15-oled',
    name: 'Dell XPS 15 OLED',
    brand: 'Dell',
    category: 'laptops',
    tags: ['Pro Laptops', 'Dell & HP'],
    subtitle: 'Core Ultra 7 · 16GB · 1TB SSD · Platinum Silver',
    price: 1920000,
    originalPrice: 2150000,
    rating: 4.9,
    reviews: 48,
    badge: 'Bestseller',
    featured: true,
    deal: true,
    condition: 'Brand New / Open Box Verified',
    warranty: '12 Months Zubby Hardware Warranty',
    image: './assets/dell-xps.jpg',
    specs: {
      Processor: 'Intel Core Ultra 7 155H (16-Core)',
      Memory: '16GB DDR5 5600MHz',
      Storage: '1TB PCIe Gen4 NVMe SSD',
      Display: '15.6" 3.5K InfinityEdge OLED Touch',
      Graphics: 'NVIDIA GeForce RTX 4050 6GB',
      Build: 'CNC Machined Aluminum & Carbon Fiber Palmrest'
    },
    description:
      'Precision CNC-machined aluminum meets a jaw-dropping 3.5K InfinityEdge OLED display. Built for architects, designers, and power users who demand desktop muscle in a razor-slim chassis.'
  },
  {
    id: 'hp-spectre-x360-14',
    name: 'HP Spectre x360 14',
    brand: 'HP',
    category: 'laptops',
    tags: ['Pro Laptops', 'Dell & HP', 'Ultra-portables'],
    subtitle: 'Core Ultra 7 · 16GB · 1TB SSD · Nightfall Black',
    price: 1680000,
    originalPrice: 1850000,
    rating: 4.9,
    reviews: 39,
    badge: '2-in-1 OLED',
    featured: true,
    deal: true,
    condition: 'Brand New Sealed',
    warranty: '12 Months Zubby Care',
    image: './assets/hp-spectre.jpg',
    specs: {
      Processor: 'Intel Core Ultra 7 with AI NPU',
      Memory: '16GB LPDDR5x',
      Storage: '1TB Gen4 NVMe SSD',
      Display: '14" 2.8K OLED 120Hz 360° Convertible Touch',
      Audio: 'Quad Speakers Tuned by Poly Studio',
      Included: 'HP Rechargeable MPP2.0 Tilt Pen & Leather Sleeve'
    },
    description:
      'Flip effortlessly from executive ultrabook to digital sketching tablet. Features a vibrant 2.8K OLED touchscreen, studio-grade webcam, and all-day battery life tuned for Nigerian remote professionals.'
  },
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    brand: 'Apple',
    category: 'phones',
    tags: ['Flagship Phones'],
    subtitle: '256GB · Natural Titanium · Factory Unlocked',
    price: 1980000,
    originalPrice: 2120000,
    rating: 5.0,
    reviews: 82,
    badge: 'Flagship',
    featured: true,
    deal: false,
    condition: 'Brand New Factory Unlocked',
    warranty: '12 Months Official Apple Warranty',
    image: './assets/iphone-16-pro.jpg',
    specs: {
      Chip: 'Apple A18 Pro (3nm)',
      Storage: '256GB NVMe',
      Display: '6.9" Super Retina XDR ProMotion 120Hz',
      Camera: '48MP Fusion + 48MP Ultra Wide + 5× Telephoto',
      Network: '5G Physical SIM + eSIM (All Nigerian Networks)',
      Body: 'Grade 5 Aerospace Titanium'
    },
    description:
      'Zero carrier locks, 100% original IMEI verified right before purchase. Experience cinema-grade 4K 120fps Dolby Vision video, titanium durability, and unmatched battery endurance.'
  },
  {
    id: 'asus-rog-zephyrus-g14',
    name: 'ASUS ROG Zephyrus G14',
    brand: 'ASUS',
    category: 'laptops',
    tags: ['Gaming', 'Pro Laptops'],
    subtitle: 'Ryzen 9 · RTX 4060 · 16GB · 1TB SSD · Eclipse Grey',
    price: 2180000,
    originalPrice: 2390000,
    rating: 4.9,
    reviews: 31,
    badge: 'Gaming Beast',
    featured: true,
    deal: true,
    condition: 'Brand New Sealed',
    warranty: '12 Months Zubby Hardware Warranty',
    image: './assets/asus-rog-gaming.jpg',
    specs: {
      Processor: 'AMD Ryzen 9 8945HS',
      Graphics: 'NVIDIA GeForce RTX 4060 8GB GDDR6',
      Memory: '16GB LPDDR5X',
      Storage: '1TB PCIe 4.0 NVMe SSD',
      Display: '14" 3K ROG Nebula OLED 120Hz',
      Cooling: 'Tri-Fan Liquid Metal Thermal System'
    },
    description:
      'The ultimate portable powerhouse for 3D rendering, AI workloads, video editing, and AAA gaming — housed in a sleek CNC aluminum body that fits cleanly in any backpack.'
  },
  {
    id: 'lenovo-thinkpad-x1-carbon',
    name: 'ThinkPad X1 Carbon G11',
    brand: 'Lenovo',
    category: 'laptops',
    tags: ['Pro Laptops', 'Ultra-portables'],
    subtitle: 'Core i7 · 16GB · 512GB SSD · Carbon Black',
    price: 1150000,
    originalPrice: 1290000,
    rating: 4.8,
    reviews: 54,
    badge: 'Executive',
    featured: true,
    deal: true,
    condition: 'Mint Grade-A Verified',
    warranty: '6 Months Zubby Replacement Warranty',
    image: './assets/lenovo-thinkpad.jpg',
    specs: {
      Processor: 'Intel Core i7-1365U vPro',
      Memory: '16GB LPDDR5',
      Storage: '512GB Gen4 SSD',
      Display: '14" WUXGA Anti-Glare IPS (400 nits)',
      Weight: 'Ultra-Light 1.12 kg Carbon-Fiber Weave',
      Security: 'Fingerprint Reader + IR Face Login + Privacy Shutter'
    },
    description:
      'Legendary keyboard comfort, military-grade MIL-STD-810H toughness, and featherweight portability. Inspected across 40 diagnostic points by Zubby Teck engineers.'
  },
  {
    id: 'samsung-s25-ultra',
    name: 'Galaxy S25 Ultra 5G',
    brand: 'Samsung',
    category: 'phones',
    tags: ['Flagship Phones'],
    subtitle: '256GB · Titanium Grey · Built-in S-Pen',
    price: 1820000,
    originalPrice: 1960000,
    rating: 4.9,
    reviews: 44,
    badge: 'Pro Camera',
    featured: true,
    deal: true,
    condition: 'Brand New Factory Unlocked',
    warranty: '12 Months Samsung Care + Zubby',
    image: './assets/samsung-s25-ultra.jpg',
    specs: {
      Processor: 'Snapdragon 8 Elite for Galaxy',
      Storage: '256GB UFS 4.0 · 12GB RAM',
      Display: '6.9" Dynamic AMOLED 2X Anti-Reflective',
      Camera: '200MP Quad Telephoto Camera System',
      Battery: '5000mAh · 45W Super Fast Charging',
      Extras: 'Integrated Bluetooth S-Pen & Galaxy AI'
    },
    description:
      'Unrivaled 200MP zoom photography, integrated S-Pen productivity, and blazing Snapdragon flagship speed — dual-SIM unlocked for MTN, Airtel, and Glo 5G.'
  },
  {
    id: 'galaxy-z-flip-6',
    name: 'Galaxy Z Flip 6 5G',
    brand: 'Samsung',
    category: 'phones',
    tags: ['Foldables', 'Flagship Phones'],
    subtitle: '256GB · Deep Purple · Pocket Foldable',
    price: 1350000,
    originalPrice: 1490000,
    rating: 4.8,
    reviews: 27,
    badge: 'Foldable',
    featured: true,
    deal: true,
    condition: 'Brand New Unlocked',
    warranty: '12 Months Zubby Verified Warranty',
    image: './assets/galaxy-z-flip.jpg',
    specs: {
      Processor: 'Snapdragon 8 Gen 3 for Galaxy',
      Memory: '12GB RAM · 256GB Storage',
      MainScreen: '6.7" Foldable Dynamic AMOLED 120Hz',
      CoverScreen: '3.4" Super AMOLED FlexWindow',
      Camera: '50MP Pro-Grade FlexCam',
      Hinge: 'Armor Aluminum Dual-Rail FlexHinge'
    },
    description:
      'Turn heads everywhere with iconic compact foldability, hands-free FlexCam content creation, and full flagship performance in your pocket.'
  },
  {
    id: 'hp-elitebook-840-g10',
    name: 'HP EliteBook 840 G10',
    brand: 'HP',
    category: 'laptops',
    tags: ['Pro Laptops', 'Dell & HP', 'Ultra-portables'],
    subtitle: 'Core i7 13th Gen · 16GB · 512GB · Silver',
    price: 785000,
    originalPrice: 890000,
    rating: 4.9,
    reviews: 91,
    badge: 'Hot Deal',
    featured: false,
    deal: true,
    condition: 'Direct UK-Grade Mint',
    warranty: '6 Months Zubby Care Warranty',
    image: './assets/hp-spectre.jpg',
    specs: {
      Processor: 'Intel Core i7-1355U (10-Core)',
      Memory: '16GB DDR5 (Upgradeable to 64GB)',
      Storage: '512GB NVMe SSD',
      Display: '14" Full HD+ IPS Anti-Glare',
      Keyboard: 'Spill-Resistant Backlit Keyboard',
      Battery: 'Excellent 92%+ Tested Health + Original 65W Type-C'
    },
    description:
      'Nigeria’s #1 corporate & tech-career workhorse. Tested, clean aluminum build, original Type-C charger included, zero hidden defects — backed by our honest 6-month hardware warranty.'
  },
  {
    id: 'dell-latitude-7430',
    name: 'Dell Latitude 7430',
    brand: 'Dell',
    category: 'laptops',
    tags: ['Pro Laptops', 'Dell & HP'],
    subtitle: 'Core i7 · 16GB RAM · 512GB NVMe · Matte Silver',
    price: 640000,
    originalPrice: 730000,
    rating: 4.8,
    reviews: 76,
    badge: 'Value Pick',
    featured: false,
    deal: true,
    condition: 'Direct Foreign-Used Mint',
    warranty: '6 Months Zubby Hardware Warranty',
    image: './assets/dell-xps.jpg',
    specs: {
      Processor: 'Intel Core i7-1265U vPro',
      Memory: '16GB RAM',
      Storage: '512GB NVMe SSD',
      Display: '14" Full HD ComfortView Plus',
      Ports: '2× Thunderbolt 4, HDMI 2.0, USB-A',
      Bonus: 'Free Protective Sleeve & Original Dell Type-C Adapter'
    },
    description:
      'Dependable, ultra-snappy, and priced right for students, developers, and business owners. Every Dell Latitude is stress-tested for thermals, SSD health, and battery backup.'
  },
  {
    id: 'macbook-air-13-m3',
    name: 'MacBook Air 13" M3',
    brand: 'Apple',
    category: 'laptops',
    tags: ['Apple MacBook', 'Ultra-portables'],
    subtitle: 'M3 Chip · 16GB RAM · 512GB SSD · Silver',
    price: 1590000,
    originalPrice: 1740000,
    rating: 5.0,
    reviews: 57,
    badge: 'Popular',
    featured: false,
    deal: true,
    condition: 'Brand New Sealed',
    warranty: '12 Months Official Apple Warranty',
    image: './assets/macbook-pro.jpg',
    specs: {
      Processor: 'Apple M3 8-Core CPU / 10-Core GPU',
      Memory: '16GB Unified Memory',
      Storage: '512GB SSD',
      Display: '13.6" Liquid Retina (500 nits)',
      Battery: 'Up to 18 Hours Fanless Silent Operation',
      Weight: '1.24 kg Ultra-Portable'
    },
    description:
      'Silent, razor-thin, and effortless all-day battery — the MacBook Air M3 keeps going even when NEPA takes light. Ships sealed with verifiable Apple serial number.'
  },
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro',
    brand: 'Apple',
    category: 'phones',
    tags: ['Flagship Phones'],
    subtitle: '256GB · Natural Titanium · 95%+ Battery',
    price: 1380000,
    originalPrice: 1495000,
    rating: 4.9,
    reviews: 63,
    badge: 'Best Value',
    featured: false,
    deal: true,
    condition: 'Direct Clean Mint (Unlocked)',
    warranty: '6 Months Zubby Verified Warranty',
    image: './assets/iphone-16-pro.jpg',
    specs: {
      Chip: 'Apple A17 Pro',
      Storage: '256GB',
      Display: '6.1" Super Retina XDR 120Hz',
      Camera: '48MP ProRAW Triple Camera System',
      Port: 'USB-C 10Gbps Fast Data & Charging',
      Status: 'Never Opened, Original Screen & True Tone Intact'
    },
    description:
      'Guaranteed untouched original parts, Face ID & True Tone 100% active, factory unlocked for all Nigerian SIMs and eSIMs.'
  },
  {
    id: 'studio-anc-audio-bundle',
    name: 'Studio ANC Pro Audio Kit',
    brand: 'Apple',
    category: 'audio',
    tags: ['Audio'],
    subtitle: 'Over-Ear ANC Headphones + Wireless ANC Earbuds',
    price: 420000,
    originalPrice: 495000,
    rating: 4.9,
    reviews: 35,
    badge: 'Studio Audio',
    featured: false,
    deal: true,
    condition: 'Brand New Sealed',
    warranty: '6 Months Zubby Warranty',
    image: './assets/audio-bundle.jpg',
    specs: {
      NoiseCancellation: 'Hybrid Active Noise Cancellation + Transparency',
      Connectivity: 'Bluetooth 5.3 Multi-Device (Laptop + Phone)',
      Battery: '40 Hrs Over-Ear / 30 Hrs Earbuds w/ Case',
      Audio: 'Lossless Spatial Audio Drivers',
      Charging: 'USB-C Fast Charge + Wireless Case'
    },
    description:
      'Block out generator hum and office noise completely. Seamlessly switch between Zoom meetings on your laptop and music on your phone.'
  },
  {
    id: 'airpods-pro-2-usbc',
    name: 'AirPods Pro (2nd Gen USB-C)',
    brand: 'Apple',
    category: 'audio',
    tags: ['Audio'],
    subtitle: 'H2 Chip · Adaptive ANC · MagSafe USB-C Case',
    price: 345000,
    originalPrice: 380000,
    rating: 5.0,
    reviews: 52,
    badge: 'Bestseller',
    featured: false,
    deal: false,
    condition: 'Brand New Authentic Sealed',
    warranty: '12 Months Warranty',
    image: './assets/audio-bundle.jpg',
    specs: {
      Chip: 'Apple H2 Audio Chip',
      Features: 'Adaptive Audio, Conversation Awareness, Precision Find My',
      Resistance: 'IP54 Dust, Sweat & Water Resistant',
      Battery: 'Up to 30 Hours Listening Time with MagSafe Case'
    },
    description:
      '100% genuine Apple AirPods Pro 2 with verifiable serial number, crystal-clear calls, and industry-leading active noise cancellation.'
  },
  {
    id: 'zubby-pro-140w-kit',
    name: 'Zubby Pro 140W GaN Power Kit',
    brand: 'Zubby',
    category: 'accessories',
    tags: ['Accessories'],
    subtitle: '140W 3-Port GaN Charger · 7-in-1 Hub · Power Bank',
    price: 125000,
    originalPrice: 155000,
    rating: 4.9,
    reviews: 69,
    badge: 'Essential',
    featured: false,
    deal: true,
    condition: 'Brand New',
    warranty: '12 Months Replacement Warranty',
    image: './assets/tech-accessories.jpg',
    specs: {
      Charger: '140W GaN PD 3.1 (Charges MacBook + Phone Together)',
      Hub: 'Aluminum 7-in-1 (4K HDMI, 100W PD, 3× USB 3.0, SD/TF)',
      PowerBank: '20,000mAh 65W Laptop & MagSafe Backup Power',
      Protection: 'Built-in Nigerian Surge & Voltage Guard'
    },
    description:
      'Built specifically for power reliability — charge your MacBook, Dell, HP, and smartphone simultaneously with surge protection and portable backup power.'
  },
  {
    id: 'magsafe-titanium-powerbank',
    name: 'Titanium MagSafe 10K Power Bank',
    brand: 'Zubby',
    category: 'accessories',
    tags: ['Accessories'],
    subtitle: '10,000mAh · 20W PD + 15W Qi2 Magnetic Snap',
    price: 58000,
    originalPrice: 68000,
    rating: 4.8,
    reviews: 41,
    badge: 'New Arrival',
    featured: false,
    deal: false,
    condition: 'Brand New',
    warranty: '6 Months Replacement Warranty',
    image: './assets/tech-accessories.jpg',
    specs: {
      Capacity: '10,000mAh High-Density Li-Polymer',
      Wireless: '15W Qi2 Magnetic Fast Charge',
      Wired: '20W USB-C Power Delivery Input/Output',
      Design: 'Ultra-Slim Brushed Titanium Alloy Finish'
    },
    description:
      'Snap onto your iPhone or fast-charge any Android device via USB-C without bulky cables. Pocket-friendly and aircraft-safe.'
  }
];

window.ZUBBY_REVIEWS = [
  {
    name: 'Chinedu Okafor',
    role: 'Full-Stack Engineer · Lekki, Lagos',
    product: 'MacBook Pro 14" M4',
    text: 'Ordered my MacBook Pro M4 at 10 AM and received it sealed in Lekki by 2:30 PM. Serial number checked out on Apple’s portal right in front of the dispatch rider. Zubby Teck is 100% legit!'
  },
  {
    name: 'Amina Abdullahi',
    role: 'Product Designer · Wuse II, Abuja',
    product: 'HP Spectre x360 14',
    text: 'I was nervous ordering a ₦1.6M laptop to Abuja, but Zubby did a live video inspection of the exact laptop and sent waybill proof immediately. Arrived next day in spotless condition.'
  },
  {
    name: 'Tunde Adeyemi',
    role: 'Video Producer · Port Harcourt',
    product: 'Dell XPS 15 OLED',
    text: 'Cleanest Dell XPS deal I found anywhere in Nigeria. Battery health was top-notch, original Dell charger included, and their WhatsApp support helped me pick the exact GPU spec I needed.'
  },
  {
    name: 'Ngozi Eze',
    role: 'Brand Strategist · Victoria Island',
    product: 'iPhone 16 Pro Max',
    text: 'Bought my HP EliteBook last year and came back for the iPhone 16 Pro Max. Honest pricing, zero stories, real warranty receipt. Easily my go-to plug for tech.'
  }
];

window.ZUBBY_FAQS = [
  {
    q: 'Are Zubby Teck laptops and phones 100% authentic and verified?',
    a: 'Yes — every single device passes our 40-point hardware & authenticity inspection (serial/IMEI verification, battery health test, screen uniformity, SSD health, and thermal stress check). You receive an official Zubby Teck warranty receipt with every order.'
  },
  {
    q: 'Do you deliver outside Lagos (Abuja, Port Harcourt, Enugu, Kano, etc.)?',
    a: 'Absolutely! We offer Same-Day Express Delivery across Lagos (with Pay-on-Delivery available in select zones) and insured 24–48 hour air/waybill delivery to Abuja, Port Harcourt, Enugu, Ibadan, Kano, Benin, and all 36 states.'
  },
  {
    q: 'Can I inspect a device via live video call before paying?',
    a: 'Yes! Transparency is why customers trust Zubby Teck. Message us on WhatsApp and our technician will hop on a live video call showing the exact laptop or phone, its serial number, specs, and battery cycle count before dispatch.'
  },
  {
    q: 'What warranty do I get on laptops and phones?',
    a: 'Brand-new sealed laptops and flagship phones carry 12 months official + Zubby Care support. Our Mint Grade-A business laptops (HP EliteBook, Dell Latitude, ThinkPad) carry a solid 6-month hardware warranty.'
  },
  {
    q: 'Can I upgrade RAM or SSD on my laptop before delivery?',
    a: 'Yes! For upgradeable Dell, HP, and Lenovo laptops, our engineers can upgrade your RAM (16GB → 32GB) or SSD (512GB → 1TB/2TB) and pre-install essential software before shipping.'
  }
];

window.formatNaira = function formatNaira(amount) {
  return '₦' + Number(amount).toLocaleString('en-NG');
};
