/**
 * ZUBBY TECK — Modern E-Commerce Storefront SPA
 *
 * Features:
 * - Zero 3D WebGL: Replaced with Auto-Sliding Promo Hero Carousel + Smooth Auto-Moving Category & Product Carousels
 * - Full Departments: Laptops (2019–2026 MacBooks, HP, Dell, Lenovo), iPhones (X–18 Pro Max), iPads, Android (Samsung), Gaming (PS5/PS4), Audio (Oraimo/itel/AirPods/Sony), Accessories
 * - Direct "Add to Cart" on every product card + Dedicated Product Detail Page with Live Color, Storage & Brand New Retail Carton vs UK Used switching
 * - Shop-Only Left Sidebar Filters (Category, Brand, Price Slider, Storage, Condition)
 * - Account System Modal: Sign In, Create Account, Continue with Google, Continue with Facebook, Forgot Password & Saved Order History
 * - Checkout: Pickup at Zubby Teck Store, Pay on Delivery (Owerri), Order via WhatsApp (09013007188)
 */

(function initZubbyApp() {
  const PRODUCTS = window.ZUBBY_PRODUCTS || [];
  const STORE = window.ZUBBY_STORE;
  const REVIEWS = window.ZUBBY_REVIEWS || [];
  const FAQS = window.ZUBBY_FAQS || [];
  const formatNaira = window.formatNaira;
  const getVariantPricing = window.getVariantPricing;
  const getColorVisual = window.getColorVisual;

  const CART_KEY = 'zubby_teck_cart_v4';
  const WISHLIST_KEY = 'zubby_teck_wishlist_v4';
  const USER_KEY = 'zubby_teck_user_v1';
  const ORDERS_KEY = 'zubby_teck_orders_v1';

  const HERO_SLIDES = [
    {
      theme: 'theme-cobalt',
      pill: '2026 ARRIVALS · BRAND NEW & UK USED',
      title: 'Work Faster With 2026 MacBooks, HP & Dell.',
      desc: 'Clean, tested MacBook Pro M5 (2026), MacBook Air M4, HP EliteBook, Dell XPS, and ThinkPad — ready for pickup in Owerri or nationwide dispatch.',
      ctaPrimary: { text: 'Shop Laptops', href: '#/laptops' },
      ctaSecondary: { text: 'View Hot Deals', href: '#/hot-deals' },
      mainImg: './assets/macbook-spaceblack.jpg',
      miniImg: './assets/hp-elitebook-silver.jpg'
    },
    {
      theme: 'theme-burgundy',
      pill: 'FACTORY UNLOCKED · IPHONE X TO 18 PRO MAX',
      title: 'Every iPhone. Genuine & Transparently Priced.',
      desc: 'Choose 64GB to 1TB, preview colors live, and switch between Brand New sealed (with carton) or clean Grade-A UK Used.',
      ctaPrimary: { text: 'Shop iPhones', href: '#/iphones' },
      ctaSecondary: { text: 'Browse All', href: '#/shop' },
      mainImg: './assets/iphone-18-burgundy.jpg',
      miniImg: './assets/iphone-17-silver.jpg'
    },
    {
      theme: 'theme-slate',
      pill: 'APPLE IPAD PRO M5 · IPAD AIR M3 · IPAD 11TH GEN',
      title: 'Create, Study & Present Anywhere on iPad.',
      desc: 'Ultra-thin Tandem OLED iPad Pro and M3 iPad Air with honest Nigerian Naira prices and reliable Zubby Teck support.',
      ctaPrimary: { text: 'Shop iPads', href: '#/ipads' },
      ctaSecondary: { text: 'New Arrivals', href: '#/new-arrivals' },
      mainImg: './assets/ipad-pro.jpg',
      miniImg: './assets/ipad-air.jpg'
    },
    {
      theme: 'theme-obsidian',
      pill: 'PLAYSTATION 5 SLIM · PS4 PRO · ORAIMO & ITEL AUDIO',
      title: 'Level Up Your Gaming & Everyday Sound.',
      desc: 'Original PS5 Slim (Brand New with carton or clean UK Used), PS4 Pro, DualSense controllers, Oraimo FreePods ANC, and itel BudsAce.',
      ctaPrimary: { text: 'Shop Gaming', href: '#/gaming' },
      ctaSecondary: { text: 'Shop Audio', href: '#/audio' },
      mainImg: './assets/ps5-slim-photo.jpg',
      miniImg: './assets/oraimo-freepods-photo.jpg'
    }
  ];

  function defaultFilters() {
    return {
      query: '',
      categories: [],
      brands: [],
      storages: [],
      conditions: [],
      maxPrice: 3000000,
      sortBy: 'featured'
    };
  }

  const state = {
    route: 'home',
    lastRoute: null,
    deptQuery: '',
    deptSort: 'featured',
    heroIndex: 0,
    heroTimer: null,
    carouselTimers: [],
    cart: loadJSON(CART_KEY, []),
    wishlist: loadJSON(WISHLIST_KEY, []),
    user: loadJSON(USER_KEY, null),
    orders: loadJSON(ORDERS_KEY, []),
    filters: defaultFilters(),
    mobileFilterOpen: false,
    authTab: 'signin', // 'signin' | 'register' | 'forgot' | 'google' | 'facebook'
    pdp: {
      productId: null,
      storage: null,
      condition: null,
      color: null,
      qty: 1
    },
    checkout: {
      deliveryMethod: 'standard',
      paymentMethod: 'pod_owerri'
    }
  };

  function loadJSON(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  window.addEventListener('zubby:themechange', (ev) => {
    if (ev.detail && ev.detail.announce) {
      showToast(ev.detail.theme === 'dark' ? 'ZUBBY TECK · Dark Mode' : 'ZUBBY TECK · Light Mode');
    }
  });

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function makeVariantKey(id, storage, condition, color) {
    return `${id}__${storage}__${condition}__${color}`;
  }

  function addVariantToCart(productId, opts = {}, openDrawer = true) {
    const p = getProduct(productId);
    if (!p) return;

    const storage = opts.storage || p.defaultStorage || 'Standard';
    const condition = opts.condition || p.defaultCondition || 'Brand New';
    const color = opts.color || (p.colors && p.colors[0]) || 'Default';
    const qty = Math.max(1, opts.qty || 1);
    const { price } = getVariantPricing(p, storage, condition);
    const { img } = getColorVisual(p, color);
    const key = makeVariantKey(p.id, storage, condition, color);

    const existing = state.cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += qty;
      existing.unitPrice = price;
    } else {
      state.cart.push({
        key,
        id: p.id,
        name: p.name,
        image: img,
        storage,
        condition,
        color,
        unitPrice: price,
        qty
      });
    }

    saveJSON(CART_KEY, state.cart);
    updateBadges();
    renderCartDrawer();
    showToast(`Added ${p.name} to cart`);
    if (openDrawer) openOverlayDrawer('cart-drawer');
  }

  function updateCartQty(key, delta) {
    const idx = state.cart.findIndex((c) => c.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    saveJSON(CART_KEY, state.cart);
    updateBadges();
    renderCartDrawer();
    if (state.route === 'checkout') renderApp(true);
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((c) => c.key !== key);
    saveJSON(CART_KEY, state.cart);
    updateBadges();
    renderCartDrawer();
    if (state.route === 'checkout') renderApp(true);
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    const p = getProduct(productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      if (p) showToast(`Saved ${p.name}`);
    } else {
      state.wishlist.splice(idx, 1);
      if (p) showToast(`Removed ${p.name}`);
    }
    saveJSON(WISHLIST_KEY, state.wishlist);
    updateBadges();
    renderWishlistDrawer();
    document.querySelectorAll(`.heart-circle[data-id="${productId}"]`).forEach((btn) => {
      const active = state.wishlist.includes(productId);
      btn.classList.toggle('active', active);
      btn.innerHTML = heartSVG(active);
    });
  }

  function updateBadges() {
    const cartQty = state.cart.reduce((s, i) => s + i.qty, 0);
    const cEl = document.getElementById('cart-badge');
    const wEl = document.getElementById('wishlist-badge');
    if (cEl) {
      cEl.textContent = cartQty;
      cEl.classList.toggle('hidden', cartQty === 0);
    }
    if (wEl) {
      wEl.textContent = state.wishlist.length;
      wEl.classList.toggle('hidden', state.wishlist.length === 0);
    }
  }

  function updateAccountHeader() {
    const avatar = document.getElementById('header-account-avatar');
    const label = document.getElementById('header-account-label');
    if (!avatar || !label) return;
    if (state.user) {
      const initials = (state.user.name || state.user.email || 'U').slice(0, 1).toUpperCase();
      avatar.textContent = initials;
      label.textContent = state.user.name.split(' ')[0];
    } else {
      avatar.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="8" r="4"></circle><path d="M20 21a8 8 0 0 0-16 0"></path></svg>`;
      label.textContent = 'Sign In';
    }
  }

  function heartSVG(filled) {
    return filled
      ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`
      : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
  }

  /* ========================================================================
     Product Card — Always Includes Direct "Add to Cart" Button!
     ======================================================================== */
  function renderProductCard(p) {
    const isWished = state.wishlist.includes(p.id);
    const { price, originalPrice, discountPct } = getVariantPricing(p, p.defaultStorage, p.defaultCondition);

    return `
      <article class="product-card">
        <div class="product-media" data-action="go-product" data-id="${p.id}">
          ${p.badge ? `<span class="card-badge-left ${p.badgeType === 'orange' ? 'orange' : ''}">${p.badge}</span>` : ''}
          <div class="card-top-right">
            ${discountPct > 0 ? `<span class="discount-pill">-${discountPct}%</span>` : ''}
            <button
              class="heart-circle ${isWished ? 'active' : ''}"
              data-action="toggle-wishlist"
              data-id="${p.id}"
              aria-label="Save ${p.name}"
            >${heartSVG(isWished)}</button>
          </div>
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="product-body">
          <span class="product-brand-tag">${p.brand} · ${p.defaultCondition}</span>
          <h3 class="product-name" data-action="go-product" data-id="${p.id}">${p.name}</h3>
          <p class="product-sub">${p.subtitle}</p>
          <div class="product-price-line">
            <span class="price-now">${formatNaira(price)}</span>
            ${originalPrice ? `<span class="price-was">${formatNaira(originalPrice)}</span>` : ''}
          </div>
          <div class="card-btn-row">
            <button class="btn btn-primary btn-sm add-btn" data-action="quick-add" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      </article>
    `;
  }

  /* ========================================================================
     1. HOME PAGE — Auto-Sliding Hero + Moving Category Strip + Horizontal Carousels
     ======================================================================== */
  function renderHorizontalCarouselSection(id, eyebrow, title, seeAllHref, seeAllText, items) {
    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow">${eyebrow}</div>
              <h2 class="section-title">${title}</h2>
            </div>
            <div class="carousel-controls">
              <button class="carousel-arrow" data-action="scroll-carousel" data-target="${id}" data-dir="-1" aria-label="Scroll left">‹</button>
              <button class="carousel-arrow" data-action="scroll-carousel" data-target="${id}" data-dir="1" aria-label="Scroll right">›</button>
              <a href="${seeAllHref}" class="see-all-link" style="margin-left: 8px;">${seeAllText} →</a>
            </div>
          </div>
          <div class="carousel-shell">
            <div class="h-carousel-track" id="${id}" data-autoscroll="true">
              ${items.map(renderProductCard).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderHomePage() {
    const categories = [
      { name: 'Laptops', count: 'Mac, HP, Dell', img: './assets/macbook-spaceblack.jpg', href: '#/laptops' },
      { name: 'iPhones', count: 'X to 18 Pro Max', img: './assets/iphone-18-burgundy.jpg', href: '#/iphones' },
      { name: 'iPads', count: 'Pro, Air & 11th', img: './assets/ipad-pro.jpg', href: '#/ipads' },
      { name: 'Android', count: 'Samsung Galaxy', img: './assets/samsung-s25-ultra.jpg', href: '#/smartphones' },
      { name: 'Gaming', count: 'PS5, PS4 & RTX', img: './assets/ps5-slim-photo.jpg', href: '#/gaming' },
      { name: 'Audio', count: 'Oraimo, itel, AirPods', img: './assets/oraimo-freepods-photo.jpg', href: '#/audio' },
      { name: 'Accessories', count: 'Chargers & Hubs', img: './assets/tech-accessories.jpg', href: '#/accessories' },
      { name: 'Hot Deals', count: 'Save More', img: './assets/iphone-17-orange.jpg', href: '#/hot-deals' }
    ];

    const hotDeals = PRODUCTS.filter((p) => p.badge === 'Hot Deal' || p.badge === 'New' || p.badge === '2026 New' || p.hotDeal).slice(0, 10);
    const iphones = PRODUCTS.filter((p) => p.category === 'iphones').slice(0, 10);
    const laptops = PRODUCTS.filter((p) => p.category === 'laptops' && !p.shopOnly);
    const ipads = PRODUCTS.filter((p) => p.category === 'ipads');
    const gamingAndAudio = [
      ...PRODUCTS.filter((p) => p.category === 'gaming'),
      ...PRODUCTS.filter((p) => p.category === 'audio').slice(0, 4)
    ];

    return `
      <!-- AUTO-SLIDING PROMO HERO BANNER CAROUSEL -->
      <section class="hero-section">
        <div class="container">
          <div class="hero-slider-shell" id="hero-slider-shell">
            <div class="hero-track" id="hero-track">
              ${HERO_SLIDES.map(
                (s) => `
                <div class="hero-slide ${s.theme}">
                  <div>
                    <div class="hero-pill">${s.pill}</div>
                    <h1>${s.title}</h1>
                    <p>${s.desc}</p>
                    <div class="hero-btn-group">
                      <a href="${s.ctaPrimary.href}" class="btn btn-orange">${s.ctaPrimary.text}</a>
                      <a href="${s.ctaSecondary.href}" class="btn btn-ghost-white">${s.ctaSecondary.text}</a>
                    </div>
                  </div>
                  <div class="hero-visual-collage">
                    <img src="${s.mainImg}" alt="${s.title}" class="hero-showcase-img" />
                    <img src="${s.miniImg}" alt="Featured Zubby Teck gadget" class="hero-showcase-mini" />
                  </div>
                </div>`
              ).join('')}
            </div>

            <button class="hero-nav-btn prev" data-action="hero-step" data-dir="-1" aria-label="Previous Slide">‹</button>
            <button class="hero-nav-btn next" data-action="hero-step" data-dir="1" aria-label="Next Slide">›</button>

            <div class="hero-dots" id="hero-dots">
              ${HERO_SLIDES.map((_, i) => `<button class="hero-dot ${i === 0 ? 'active' : ''}" data-action="hero-goto" data-idx="${i}" aria-label="Slide ${i + 1}"></button>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- MOVING HORIZONTAL CATEGORY STRIP (Tap iPads, Laptops, iPhones, etc.) -->
      <section class="section" style="padding: 18px 0 8px;">
        <div class="container">
          <div class="section-header" style="margin-bottom: 14px;">
            <div>
              <h2 class="section-title" style="font-size: 1.28rem;">Browse by Category</h2>
            </div>
            <div class="carousel-controls">
              <button class="carousel-arrow" data-action="scroll-carousel" data-target="cat-strip-track" data-dir="-1" aria-label="Scroll categories left">‹</button>
              <button class="carousel-arrow" data-action="scroll-carousel" data-target="cat-strip-track" data-dir="1" aria-label="Scroll categories right">›</button>
            </div>
          </div>
          <div class="cat-marquee-wrap">
            <div class="cat-scroll-track" id="cat-strip-track" data-autoscroll="true">
              ${categories
                .map(
                  (c) => `
                <a href="${c.href}" class="cat-tile">
                  <img src="${c.img}" alt="${c.name}" class="cat-tile-img" loading="lazy" />
                  <div>
                    <div class="cat-tile-name">${c.name}</div>
                    <div class="cat-tile-count">${c.count}</div>
                  </div>
                </a>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- AUTO-MOVING HORIZONTAL CAROUSELS -->
      ${renderHorizontalCarouselSection('carousel-deals', 'LIMITED OFFERS', 'Hot Deals & New Arrivals', '#/hot-deals', 'See All Deals', hotDeals)}
      ${renderHorizontalCarouselSection('carousel-laptops', 'CORE SPECIALTY · 2019–2026', 'MacBooks, HP, Dell & Lenovo', '#/laptops', 'All Laptops', laptops)}
      ${renderHorizontalCarouselSection('carousel-iphones', 'FACTORY UNLOCKED', 'Apple iPhones (X – 18 Pro Max)', '#/iphones', 'All iPhones', iphones)}

      <!-- DEDICATED IPADS SHOWCASE -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow accent">APPLE IPADS</div>
              <h2 class="section-title">iPad Pro, iPad Air &amp; Everyday iPads</h2>
            </div>
            <a href="#/ipads" class="see-all-link">View All iPads →</a>
          </div>
          <div class="product-grid">
            ${ipads.map(renderProductCard).join('')}
          </div>
        </div>
      </section>

      ${renderHorizontalCarouselSection('carousel-gaming-audio', 'PS5 · PS4 · ORAIMO · ITEL · AIRPODS', 'Gaming Consoles & Audio', '#/gaming', 'Explore Gaming', gamingAndAudio)}

      <!-- WHY SHOP ZUBBY TECK TRUST STRIP -->
      <section class="section">
        <div class="container">
          <div class="trust-strip">
            <div class="trust-item">
              <div class="trust-icon">✓</div>
              <div><h3>Tested &amp; Authentic</h3><p>Original Brand New sealed devices &amp; clean graded UK Used options.</p></div>
            </div>
            <div class="trust-item">
              <div class="trust-icon">⚡</div>
              <div><h3>Pay on Delivery (Owerri)</h3><p>Inspect your device in Owerri or walk into Zubby Teck Store for pickup.</p></div>
            </div>
            <div class="trust-item">
              <div class="trust-icon">🚚</div>
              <div><h3>Nationwide Shipping</h3><p>Fast insured delivery to Lagos, Abuja, Port Harcourt &amp; all states.</p></div>
            </div>
            <div class="trust-item">
              <div class="trust-icon">💬</div>
              <div><h3>Direct WhatsApp Desk</h3><p>Order or ask for a live device video anytime on 09013007188.</p></div>
            </div>
          </div>
        </div>
      </section>

      <!-- CUSTOMER REVIEWS -->
      <section class="section" style="padding-top: 8px;">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow">VERIFIED BUYERS</div>
              <h2 class="section-title">What Customers Say About Zubby Teck</h2>
            </div>
            <a href="#/about" class="see-all-link">About Us →</a>
          </div>
          <div class="reviews-grid">
            ${REVIEWS.map(
              (r) => `
              <div class="review-card">
                <div style="color: var(--accent); font-size: 0.9rem;">★★★★★</div>
                <p style="font-size: 0.86rem; color: var(--text-secondary); flex: 1;">“${r.text}”</p>
                <div style="font-size: 0.74rem; font-weight: 700; color: var(--brand-primary);">${r.product}</div>
                <div>
                  <div style="font-size: 0.88rem; font-weight: 700;">${r.name}</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">${r.role}</div>
                </div>
              </div>`
            ).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     HERO SLIDER & AUTO-MOVING CAROUSEL CONTROLLERS
     ======================================================================== */
  function stopHomeAnimations() {
    if (state.heroTimer) {
      clearInterval(state.heroTimer);
      state.heroTimer = null;
    }
    state.carouselTimers.forEach((t) => clearInterval(t));
    state.carouselTimers = [];
  }

  function updateHeroSlideUI() {
    const track = document.getElementById('hero-track');
    if (track) track.style.transform = `translateX(-${state.heroIndex * 100}%)`;
    document.querySelectorAll('#hero-dots .hero-dot').forEach((d, i) => {
      d.classList.toggle('active', i === state.heroIndex);
    });
  }

  function startHomeAnimations() {
    stopHomeAnimations();
    state.heroIndex = 0;

    // Auto-slide Hero Banner every 5.2s
    state.heroTimer = setInterval(() => {
      state.heroIndex = (state.heroIndex + 1) % HERO_SLIDES.length;
      updateHeroSlideUI();
    }, 5200);

    // Touch swipe support for mobile Hero Slider
    const shell = document.getElementById('hero-slider-shell');
    if (shell) {
      let startX = 0;
      shell.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
      shell.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].clientX - startX;
        if (Math.abs(diff) > 45) {
          state.heroIndex = (state.heroIndex + (diff < 0 ? 1 : -1) + HERO_SLIDES.length) % HERO_SLIDES.length;
          updateHeroSlideUI();
        }
      }, { passive: true });
    }

    // Gentle auto-gliding horizontal strips (pauses while hovering or touching!)
    document.querySelectorAll('[data-autoscroll="true"]').forEach((track, idx) => {
      let paused = false;
      track.addEventListener('mouseenter', () => { paused = true; });
      track.addEventListener('mouseleave', () => { paused = false; });
      track.addEventListener('touchstart', () => { paused = true; }, { passive: true });
      track.addEventListener('touchend', () => { setTimeout(() => { paused = false; }, 3500); }, { passive: true });

      const timer = setInterval(() => {
        if (paused || !document.body.contains(track)) return;
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll <= 10) return;
        if (track.scrollLeft >= maxScroll - 12) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: idx === 0 ? 180 : 280, behavior: 'smooth' });
        }
      }, 3600 + idx * 550);
      state.carouselTimers.push(timer);
    });
  }

  /* ========================================================================
     2A. SHOP PAGE — Left Sidebar Filters Strictly on Shop
     ======================================================================== */
  function getShopFilteredProducts() {
    const f = state.filters;
    let list = PRODUCTS.filter((p) => {
      if (f.categories.length && !f.categories.includes(p.category)) return false;
      if (f.brands.length && !f.brands.includes(p.brand)) return false;
      if (f.storages.length && !f.storages.some((st) => (p.storages || []).includes(st))) return false;
      if (f.conditions.length && !f.conditions.some((cd) => (p.conditions || []).includes(cd))) return false;

      const basePrice = getVariantPricing(p, p.defaultStorage, p.defaultCondition).price;
      if (basePrice > f.maxPrice) return false;

      if (f.query.trim()) {
        const q = f.query.trim().toLowerCase();
        const hay = `${p.name} ${p.brand} ${p.subtitle} ${p.category} ${p.description} ${(p.storages || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (f.sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (f.sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (f.sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }

  function renderShopPage() {
    const f = state.filters;
    const filtered = getShopFilteredProducts();

    const categoryOpts = [
      { id: 'laptops', label: 'Mac & Laptops' },
      { id: 'iphones', label: 'iPhones' },
      { id: 'ipads', label: 'iPads' },
      { id: 'smartphones', label: 'Android (Samsung)' },
      { id: 'gaming', label: 'Gaming (PS5/PS4)' },
      { id: 'audio', label: 'Audio' },
      { id: 'accessories', label: 'Accessories' }
    ];
    const brandOpts = ['Apple', 'Samsung', 'HP', 'Dell', 'Lenovo', 'Sony', 'Oraimo', 'itel', 'ASUS', 'HyperX', 'Anker'];
    const storageOpts = ['64GB', '128GB', '256GB', '512GB', '1TB'];
    const conditionOpts = ['Brand New', 'UK Used'];

    return `
      <section class="section">
        <div class="container">
          <div class="shop-top-bar">
            <div class="shop-search-box">
              <svg class="search-icon-abs" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path>
              </svg>
              <input
                type="search"
                id="shop-search-input"
                class="pill-search-input"
                value="${f.query.replace(/"/g, '&quot;')}"
                placeholder="Filter by name, brand, storage (e.g. iPad, HP, Dell, PS5, Oraimo)..."
              />
            </div>

            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <button class="btn btn-outline btn-sm mobile-filter-toggle" data-action="toggle-mobile-filters">
                Filters ${state.mobileFilterOpen ? '▲' : '▼'}
              </button>
              <select class="sort-pill-select" id="shop-sort-select" aria-label="Sort products">
                <option value="featured" ${f.sortBy === 'featured' ? 'selected' : ''}>Sort: Featured</option>
                <option value="price-asc" ${f.sortBy === 'price-asc' ? 'selected' : ''}>Price: Low to High (₦)</option>
                <option value="price-desc" ${f.sortBy === 'price-desc' ? 'selected' : ''}>Price: High to Low (₦)</option>
                <option value="rating" ${f.sortBy === 'rating' ? 'selected' : ''}>Top Rated</option>
              </select>
            </div>
          </div>

          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 18px;">
            Showing <strong>${filtered.length}</strong> of ${PRODUCTS.length} products
          </p>

          <div class="shop-layout">
            <aside class="filter-sidebar ${state.mobileFilterOpen ? 'mobile-open' : ''}">
              <h2 style="font-size: 1.02rem; font-weight: 800; margin-bottom: 16px;">Filters</h2>

              <div class="filter-group">
                <div class="filter-group-title">Category</div>
                <div class="filter-check-list">
                  ${categoryOpts
                    .map(
                      (c) => `
                    <label class="filter-check">
                      <input type="checkbox" data-filter="categories" value="${c.id}" ${f.categories.includes(c.id) ? 'checked' : ''} />
                      <span>${c.label}</span>
                    </label>`
                    )
                    .join('')}
                </div>
              </div>

              <div class="filter-group">
                <div class="filter-group-title">Brand</div>
                <div class="filter-check-list">
                  ${brandOpts
                    .map(
                      (b) => `
                    <label class="filter-check">
                      <input type="checkbox" data-filter="brands" value="${b}" ${f.brands.includes(b) ? 'checked' : ''} />
                      <span>${b}</span>
                    </label>`
                    )
                    .join('')}
                </div>
              </div>

              <div class="filter-group">
                <div class="filter-group-title">Price Range</div>
                <input type="range" id="price-range-slider" class="price-slider" min="15000" max="3000000" step="15000" value="${f.maxPrice}" />
                <div style="font-size: 0.82rem; color: var(--text-secondary); font-weight: 600;" id="price-range-label">
                  Up to ${formatNaira(f.maxPrice)}
                </div>
              </div>

              <div class="filter-group">
                <div class="filter-group-title">Storage</div>
                <div class="filter-check-list">
                  ${storageOpts
                    .map(
                      (st) => `
                    <label class="filter-check">
                      <input type="checkbox" data-filter="storages" value="${st}" ${f.storages.includes(st) ? 'checked' : ''} />
                      <span>${st}</span>
                    </label>`
                    )
                    .join('')}
                </div>
              </div>

              <div class="filter-group">
                <div class="filter-group-title">Condition</div>
                <div class="filter-check-list">
                  ${conditionOpts
                    .map(
                      (cd) => `
                    <label class="filter-check">
                      <input type="checkbox" data-filter="conditions" value="${cd}" ${f.conditions.includes(cd) ? 'checked' : ''} />
                      <span>${cd}</span>
                    </label>`
                    )
                    .join('')}
                </div>
              </div>

              <button class="btn btn-outline" style="width: 100%;" data-action="clear-filters">Clear Filters</button>
            </aside>

            <div>
              ${
                filtered.length
                  ? `<div class="product-grid cols-3">${filtered.map(renderProductCard).join('')}</div>`
                  : `
                <div style="text-align: center; padding: 60px 20px; background: var(--bg-card); border: 1px solid var(--border); border-radius: 20px;">
                  <h3 style="margin-bottom: 8px;">No matching gadgets found</h3>
                  <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 18px;">Clear filters or try a broader search.</p>
                  <button class="btn btn-primary btn-sm" data-action="clear-filters">Clear Filters</button>
                </div>`
              }
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     2B. CLEAN FULL-WIDTH DEPARTMENT PAGES (NO Left Sidebar!)
     ======================================================================== */
  function renderDepartmentPage(mode, header) {
    let items = PRODUCTS.filter((p) => {
      if (mode === 'hot-deals') return p.badge === 'Hot Deal' || p.hotDeal || (p.originalPrice && p.originalPrice - p.price >= 80000);
      if (mode === 'new-arrivals') return p.badge === 'New' || p.badge === '2026 New' || p.newArrival;
      if (mode === 'laptops') return p.category === 'laptops' && !p.shopOnly;
      return p.category === mode;
    });

    if (state.deptQuery.trim()) {
      const q = state.deptQuery.trim().toLowerCase();
      items = items.filter((p) => `${p.name} ${p.brand} ${p.subtitle} ${p.description}`.toLowerCase().includes(q));
    }

    if (state.deptSort === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
    else if (state.deptSort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);
    else if (state.deptSort === 'rating') items = [...items].sort((a, b) => b.rating - a.rating);

    return `
      <section class="section">
        <div class="container">
          <div class="section-header" style="margin-bottom: 20px;">
            <div>
              <div class="section-eyebrow accent">${header.eyebrow}</div>
              <h1 class="section-title">${header.title}</h1>
              <p class="section-subtitle">${header.desc}</p>
            </div>
            ${
              mode === 'laptops'
                ? `<a href="#/shop" class="btn btn-outline btn-sm" data-action="shop-all-laptops">Filter All HP, Dell &amp; Lenovo in Shop →</a>`
                : `<a href="#/shop" class="see-all-link">Advanced Filters in Shop →</a>`
            }
          </div>

          <div class="shop-top-bar">
            <div class="shop-search-box">
              <svg class="search-icon-abs" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path>
              </svg>
              <input
                type="search"
                id="dept-search-input"
                class="pill-search-input"
                value="${state.deptQuery.replace(/"/g, '&quot;')}"
                placeholder="Search inside ${header.title}..."
              />
            </div>

            <select class="sort-pill-select" id="dept-sort-select" aria-label="Sort products">
              <option value="featured" ${state.deptSort === 'featured' ? 'selected' : ''}>Sort: Featured</option>
              <option value="price-asc" ${state.deptSort === 'price-asc' ? 'selected' : ''}>Price: Low to High (₦)</option>
              <option value="price-desc" ${state.deptSort === 'price-desc' ? 'selected' : ''}>Price: High to Low (₦)</option>
              <option value="rating" ${state.deptSort === 'rating' ? 'selected' : ''}>Top Rated</option>
            </select>
          </div>

          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 18px;">
            Showing <strong>${items.length}</strong> ${header.title.toLowerCase()}
          </p>

          ${
            items.length
              ? `<div class="product-grid">${items.map(renderProductCard).join('')}</div>`
              : `<div style="text-align: center; padding: 54px 20px; background: var(--bg-card); border: 1px solid var(--border); border-radius: 20px;"><h3>No matches found</h3><button class="btn btn-primary btn-sm" style="margin-top: 12px;" data-action="clear-dept-search">Reset</button></div>`
          }
        </div>
      </section>
    `;
  }

  /* ========================================================================
     3. PRODUCT DETAIL PAGE (Live Color, Storage & Brand New Box vs UK Used!)
     ======================================================================== */
  function renderProductDetailPage(productId) {
    const p = getProduct(productId) || PRODUCTS[0];
    if (state.pdp.productId !== p.id) {
      state.pdp = {
        productId: p.id,
        storage: p.defaultStorage || 'Standard',
        condition: p.defaultCondition || 'Brand New',
        color: (p.colors && p.colors[0]) || 'Default',
        qty: 1
      };
    }

    const colorVis = getColorVisual(p, state.pdp.color);
    const { price, originalPrice } = getVariantPricing(p, state.pdp.storage, state.pdp.condition);
    const showCarton = state.pdp.condition === 'Brand New';

    const waText = encodeURIComponent(
      `Hello ZUBBY TECK! I want to order:\n• Product: ${p.name}\n• Storage: ${state.pdp.storage}\n• Condition: ${state.pdp.condition}${
        showCarton ? ' (Sealed Box)' : ' (Device Only)'
      }\n• Color: ${state.pdp.color}\n• Qty: ${state.pdp.qty}\n• Total: ${formatNaira(price * state.pdp.qty)}`
    );

    const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);

    return `
      <section class="section">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Home</a> / <a href="#/shop">Shop</a> / <span>${p.name}</span>
          </div>

          <div class="pdp-grid">
            <div class="pdp-gallery">
              <div class="pdp-stage-wrap ${showCarton ? 'with-box' : ''}">
                <img src="${colorVis.img}" alt="${p.name} in ${state.pdp.color}" class="pdp-device-img" style="filter: ${colorVis.filter};" />
                ${
                  showCarton
                    ? `
                  <div class="retail-carton ${p.boxTheme || 'apple-light'}" aria-label="Brand New Sealed Box">
                    <span class="carton-seal-tag">SEALED BOX</span>
                    <div>
                      <div class="carton-brand">${p.brand}</div>
                      <div class="carton-model">${p.name}</div>
                    </div>
                    <div class="carton-sub">${state.pdp.storage !== 'Standard' ? state.pdp.storage + ' · ' : ''}${state.pdp.color}</div>
                  </div>`
                    : ''
                }
              </div>
              <div class="pdp-condition-badge ${showCarton ? 'brand-new' : ''}">
                ${showCarton ? '✓ Brand New · Sealed Retail Carton Included' : '✓ UK Used · Clean Device Only (No Carton)'}
              </div>
            </div>

            <div class="pdp-info">
              <div style="display: flex; align-items: center; gap: 8px; font-size: 0.85rem;">
                <span style="color: var(--accent);">★★★★★</span>
                <span style="color: var(--text-muted);">${p.rating.toFixed(1)} (${p.reviews} reviews)</span>
              </div>
              <h1>${p.name}</h1>
              <div class="pdp-stock">✓ In stock — ready for delivery or Pickup at Zubby Teck Store</div>
              <div class="pdp-price-wrap">
                <span class="pdp-price">${formatNaira(price)}</span>
                ${originalPrice ? `<span class="pdp-old-price">${formatNaira(originalPrice)}</span>` : ''}
              </div>
              <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 20px;">${p.description}</p>

              ${
                p.storages && p.storages[0] !== 'Standard'
                  ? `
                <div class="variant-block">
                  <span class="variant-label">Storage — <strong>${state.pdp.storage}</strong></span>
                  <div class="variant-pills">
                    ${p.storages.map((st) => `<button class="variant-pill ${state.pdp.storage === st ? 'active' : ''}" data-action="pdp-storage" data-val="${st}">${st}</button>`).join('')}
                  </div>
                </div>`
                  : ''
              }

              <div class="variant-block">
                <span class="variant-label">Condition — <strong>${state.pdp.condition}</strong></span>
                <div class="variant-pills">
                  ${p.conditions.map((cd) => `<button class="variant-pill ${state.pdp.condition === cd ? 'active' : ''}" data-action="pdp-condition" data-val="${cd}">${cd}</button>`).join('')}
                </div>
              </div>

              ${
                p.colors && p.colors.length
                  ? `
                <div class="variant-block">
                  <span class="variant-label">Color — <strong>${state.pdp.color}</strong></span>
                  <div class="variant-pills">
                    ${p.colors.map((col) => `<button class="variant-pill ${state.pdp.color === col ? 'active' : ''}" data-action="pdp-color" data-val="${col}">${col}</button>`).join('')}
                  </div>
                </div>`
                  : ''
              }

              <div class="variant-block">
                <span class="variant-label">Quantity</span>
                <div class="qty-pill-control">
                  <button class="qty-pill-btn" data-action="pdp-qty" data-dir="-1">−</button>
                  <strong style="min-width: 24px; text-align: center;">${state.pdp.qty}</strong>
                  <button class="qty-pill-btn" data-action="pdp-qty" data-dir="1">+</button>
                </div>
              </div>

              <div class="pdp-cta-grid">
                <button class="btn btn-primary" data-action="pdp-add-cart">Add to Cart</button>
                <button class="btn btn-orange" data-action="pdp-buy-now">Buy Now</button>
              </div>
              <a href="https://wa.me/${STORE.phoneRaw}?text=${waText}" target="_blank" rel="noopener" class="btn btn-outline" style="width: 100%;">
                Order via WhatsApp (09013007188)
              </a>

              <div class="specs-card">
                ${Object.entries(p.specs)
                  .map(([k, v]) => `<div class="spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>`)
                  .join('')}
              </div>
            </div>
          </div>

          ${
            related.length
              ? `
            <div style="margin-top: 56px;">
              <div class="section-header">
                <h2 class="section-title">Similar Devices</h2>
                <a href="#/shop" class="see-all-link">Browse Shop →</a>
              </div>
              <div class="product-grid">${related.map(renderProductCard).join('')}</div>
            </div>`
              : ''
          }
        </div>
      </section>
    `;
  }

  /* ========================================================================
     4. CHECKOUT PAGE (Auto-Fills Signed-In User, Owerri POD + WhatsApp Only)
     ======================================================================== */
  function renderCheckoutPage() {
    if (!state.cart.length) {
      return `
        <section class="section">
          <div class="container" style="text-align: center; padding: 64px 20px;">
            <h1 class="section-title" style="margin-bottom: 10px;">Your cart is empty</h1>
            <p class="section-subtitle" style="margin-bottom: 24px;">Add a laptop, iPhone, iPad, console, or accessory to check out.</p>
            <a href="#/shop" class="btn btn-primary">Explore Zubby Teck Shop</a>
          </div>
        </section>
      `;
    }

    const subtotal = getCartSubtotal();
    const deliveryFee = state.checkout.deliveryMethod === 'pickup' ? 0 : STORE.deliveryFee;
    const total = subtotal + deliveryFee;
    const u = state.user || {};

    return `
      <section class="section">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Home</a> / <a href="#/shop">Shop</a> / <span>Checkout</span></div>
          <h1 class="section-title" style="margin-bottom: 24px;">Checkout</h1>

          <form id="full-checkout-form" class="checkout-grid">
            <div>
              <div class="checkout-card">
                <h2>Customer Information</h2>
                <div class="form-grid-2">
                  <div class="form-group">
                    <label class="form-label">Full Name</label>
                    <input name="fullName" class="form-input" required value="${(u.name || '').replace(/"/g, '&quot;')}" placeholder="e.g. Chinedu Okafor" />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Phone Number</label>
                    <input name="phone" class="form-input" type="tel" required value="${(u.phone || '').replace(/"/g, '&quot;')}" placeholder="080..." />
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Email</label>
                  <input name="email" class="form-input" type="email" value="${(u.email || '').replace(/"/g, '&quot;')}" placeholder="you@gmail.com" />
                </div>
                <div class="form-group">
                  <label class="form-label">Delivery Address</label>
                  <input name="address" class="form-input" required placeholder="House number, street, landmark" />
                </div>
                <div class="form-grid-2">
                  <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">City</label>
                    <input name="city" class="form-input" required placeholder="e.g. Owerri" />
                  </div>
                  <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">State</label>
                    <input name="state" class="form-input" required placeholder="e.g. Imo State" />
                  </div>
                </div>
              </div>

              <div class="checkout-card">
                <h2>Delivery Method</h2>
                <label class="radio-option ${state.checkout.deliveryMethod === 'standard' ? 'selected' : ''}">
                  <input type="radio" name="deliveryMethod" value="standard" data-action="checkout-delivery" ${state.checkout.deliveryMethod === 'standard' ? 'checked' : ''} />
                  <span>Standard Delivery — Owerri / Lagos: 1–2 days, Other states: 2–5 days (${formatNaira(STORE.deliveryFee)})</span>
                </label>
                <label class="radio-option ${state.checkout.deliveryMethod === 'pickup' ? 'selected' : ''}">
                  <input type="radio" name="deliveryMethod" value="pickup" data-action="checkout-delivery" ${state.checkout.deliveryMethod === 'pickup' ? 'checked' : ''} />
                  <span>Pickup at Zubby Teck Store (FREE)</span>
                </label>
              </div>

              <div class="checkout-card">
                <h2>Payment Method</h2>
                <label class="radio-option ${state.checkout.paymentMethod === 'pod_owerri' ? 'selected' : ''}">
                  <input type="radio" name="paymentMethod" value="pod_owerri" data-action="checkout-payment" ${state.checkout.paymentMethod === 'pod_owerri' ? 'checked' : ''} />
                  <span>Pay on Delivery (Owerri)</span>
                </label>
                <label class="radio-option ${state.checkout.paymentMethod === 'whatsapp' ? 'selected' : ''}">
                  <input type="radio" name="paymentMethod" value="whatsapp" data-action="checkout-payment" ${state.checkout.paymentMethod === 'whatsapp' ? 'checked' : ''} />
                  <span>Order via WhatsApp</span>
                </label>
              </div>

              <button type="submit" class="btn btn-orange" style="width: 100%; padding: 15px 24px; font-size: 0.98rem;">
                Place Order · ${formatNaira(total)}
              </button>
            </div>

            <div class="checkout-card" style="position: sticky; top: 132px;">
              <h2>Order Summary</h2>
              <div style="display: flex; flex-direction: column; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border); margin-bottom: 14px;">
                ${state.cart
                  .map(
                    (item) => `
                  <div style="display: flex; justify-content: space-between; gap: 12px; font-size: 0.87rem;">
                    <div>
                      <div style="font-weight: 600;">${item.name} × ${item.qty}</div>
                      <div style="font-size: 0.75rem; color: var(--text-muted);">${item.storage !== 'Standard' ? item.storage + ' • ' : ''}${item.color} • ${item.condition}</div>
                    </div>
                    <div style="font-weight: 700; white-space: nowrap;">${formatNaira(item.unitPrice * item.qty)}</div>
                  </div>`
                  )
                  .join('')}
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 8px;"><span>Subtotal</span><span>${formatNaira(subtotal)}</span></div>
              <div style="display: flex; justify-content: space-between; font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 14px;"><span>Delivery</span><span>${deliveryFee === 0 ? 'FREE' : formatNaira(deliveryFee)}</span></div>
              <div style="display: flex; justify-content: space-between; font-size: 1.14rem; font-weight: 900; padding-top: 12px; border-top: 1px solid var(--border);"><span>Total</span><span>${formatNaira(total)}</span></div>
            </div>
          </form>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     5. ABOUT ZUBBY TECK PAGE
     ======================================================================== */
  function renderAboutPage() {
    return `
      <section class="section">
        <div class="container">
          <div style="padding-bottom: 28px; border-bottom: 1px solid var(--border); margin-bottom: 36px;">
            <h1 class="section-title" style="font-size: clamp(1.9rem, 3.2vw, 2.6rem);">About Zubby Teck</h1>
            <p class="section-subtitle">${STORE.tagline}</p>
          </div>

          <div class="about-story-grid">
            <div>
              <div class="section-eyebrow accent">ABOUT US</div>
              <h2 class="section-title" style="margin-bottom: 14px;">Clean Devices. Straightforward Deals. Dependable Support.</h2>
              <p style="font-size: 0.94rem; color: var(--text-secondary); margin-bottom: 12px;">
                <strong>Zubby Teck</strong> is a trusted Nigerian gadget and computer store focused on delivering clean, original laptops (Apple MacBooks, HP, Dell, Lenovo, and gaming laptops), factory-unlocked iPhones, Apple iPads, Samsung Galaxy phones, PlayStation consoles, Oraimo &amp; itel audio, and accessories.
              </p>
              <p style="font-size: 0.94rem; color: var(--text-secondary);">
                Every Brand New and UK Used unit is thoroughly checked before pickup or dispatch — with Pay on Delivery in Owerri, Pickup at Zubby Teck Store, and dependable delivery across Nigeria.
              </p>

              <div class="about-stats-row">
                <div><div class="about-stat-num">3,000+</div><div class="about-stat-label">Happy Customers</div></div>
                <div><div class="about-stat-num">100%</div><div class="about-stat-label">Tested Units</div></div>
                <div><div class="about-stat-num">4.9★</div><div class="about-stat-label">Buyer Rating</div></div>
              </div>
            </div>

            <div style="background: #f5f6f8; border-radius: 22px; padding: 24px; border: 1px solid var(--border);">
              <img src="./assets/macbook-spaceblack.jpg" alt="Zubby Teck Laptops" style="width: 100%; border-radius: 14px;" />
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 26px;">
            <div>
              <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 14px;">Frequently Asked Questions</h3>
              ${FAQS.map((f, i) => `<div class="faq-item ${i === 0 ? 'open' : ''}"><button class="faq-q" data-action="toggle-faq"><span>${f.q}</span><span>+</span></button><div class="faq-a">${f.a}</div></div>`).join('')}
            </div>

            <div class="checkout-card">
              <h2>Contact Zubby Teck</h2>
              <div class="specs-card" style="margin-top: 0; margin-bottom: 18px;">
                <div class="spec-row"><span class="spec-key">WhatsApp Orders</span><span class="spec-val"><a href="https://wa.me/${STORE.phoneRaw}" target="_blank" rel="noopener">${STORE.whatsappDisplay}</a></span></div>
                <div class="spec-row"><span class="spec-key">Office Phone Number</span><span class="spec-val"><a href="tel:${STORE.officePhoneRaw}">${STORE.officePhoneDisplay}</a></span></div>
                <div class="spec-row"><span class="spec-key">Email</span><span class="spec-val"><a href="mailto:${STORE.email}">${STORE.email}</a></span></div>
                <div class="spec-row"><span class="spec-key">Store Pickup</span><span class="spec-val">${STORE.location}</span></div>
                <div class="spec-row"><span class="spec-key">Payment Options</span><span class="spec-val">Pay on Delivery (Owerri) · Order via WhatsApp</span></div>
              </div>
              <a href="https://wa.me/${STORE.phoneRaw}?text=Hello%20Zubby%20Teck%2C%20I%20would%20like%20to%20inquire%20about%20a%20device." target="_blank" rel="noopener" class="btn btn-orange" style="width: 100%;">
                Chat on WhatsApp · ${STORE.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     6. ACCOUNT & AUTH MODAL (Sign In, Create Account, Google, Facebook, Forgot Password)
     ======================================================================== */
  function openAccountModal(tab = null) {
    if (tab) state.authTab = tab;
    renderAccountModal();
    closeAllOverlays();
    document.getElementById('overlay')?.classList.add('open');
    document.getElementById('modal')?.classList.add('open');
  }

  function renderAccountModal() {
    const card = document.getElementById('modal-card');
    if (!card) return;

    if (state.user) {
      card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;">
          <h2 style="font-size: 1.25rem; font-weight: 800;">My Zubby Teck Account</h2>
          <button class="icon-btn" data-action="close-overlays">✕</button>
        </div>

        <div style="display: flex; align-items: center; gap: 14px; padding: 16px; border-radius: 16px; background: var(--bg-elevated); margin-bottom: 18px;">
          <div class="account-avatar" style="width: 46px; height: 46px; font-size: 1.1rem;">${(state.user.name || 'U').slice(0, 1).toUpperCase()}</div>
          <div>
            <div style="font-weight: 800; font-size: 1rem;">${state.user.name}</div>
            <div style="font-size: 0.82rem; color: var(--text-secondary);">${state.user.email}</div>
            <div style="font-size: 0.74rem; color: var(--emerald); font-weight: 700;">✓ Signed in via ${state.user.provider || 'Email'}</div>
          </div>
        </div>

        <h3 style="font-size: 0.92rem; font-weight: 800; margin-bottom: 10px;">Recent Orders (${state.orders.length})</h3>
        <div style="max-height: 190px; overflow-y: auto; margin-bottom: 18px;">
          ${
            state.orders.length
              ? state.orders
                  .map(
                    (o) => `
                  <div style="padding: 12px; border: 1px solid var(--border); border-radius: 12px; margin-bottom: 8px; font-size: 0.84rem;">
                    <div style="display: flex; justify-content: space-between; font-weight: 700;">
                      <span>${o.ref}</span><span>${formatNaira(o.total)}</span>
                    </div>
                    <div style="color: var(--text-muted); font-size: 0.76rem;">${o.date} · ${o.payment}</div>
                  </div>`
                  )
                  .join('')
              : `<p style="font-size: 0.84rem; color: var(--text-secondary); padding: 12px 0;">You have not placed any orders yet.</p>`
          }
        </div>

        <button class="btn btn-outline" style="width: 100%;" data-action="auth-signout">Sign Out</button>
      `;
      return;
    }

    const googleIcon = `<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.86-3c-1.07.72-2.44 1.15-3.42 1.15-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/></svg>`;
    const fbIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z"/></svg>`;

    if (state.authTab === 'google' || state.authTab === 'facebook') {
      const isGoogle = state.authTab === 'google';
      const provName = isGoogle ? 'Google' : 'Facebook';
      card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            ${isGoogle ? googleIcon : fbIcon}
            <h2 style="font-size: 1.18rem; font-weight: 800;">Continue with ${provName}</h2>
          </div>
          <button class="icon-btn" data-action="close-overlays">✕</button>
        </div>
        <p style="font-size: 0.86rem; color: var(--text-secondary); margin-bottom: 18px;">
          Enter your ${provName} email to connect your account to <strong>ZUBBY TECK</strong> for faster checkout and order tracking.
        </p>
        <form id="social-auth-form" data-provider="${provName}">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input name="name" class="form-input" required placeholder="e.g. Promise Amadi" />
          </div>
          <div class="form-group">
            <label class="form-label">${provName} Email Address</label>
            <input name="email" class="form-input" type="email" required placeholder="${isGoogle ? 'you@gmail.com' : 'you@example.com'}" />
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%; margin-bottom: 10px;">Continue as ${provName} User</button>
          <button type="button" class="btn btn-outline" style="width: 100%;" data-action="auth-tab" data-tab="signin">← Back to Sign In</button>
        </form>
      `;
      return;
    }

    if (state.authTab === 'forgot') {
      card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
          <h2 style="font-size: 1.2rem; font-weight: 800;">Reset Password</h2>
          <button class="icon-btn" data-action="close-overlays">✕</button>
        </div>
        <p style="font-size: 0.86rem; color: var(--text-secondary); margin-bottom: 18px;">
          Enter the email linked to your Zubby Teck account and we will send password recovery instructions.
        </p>
        <form id="forgot-auth-form">
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input name="email" class="form-input" type="email" required placeholder="you@gmail.com" />
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%; margin-bottom: 10px;">Send Recovery Link</button>
          <button type="button" class="btn btn-outline" style="width: 100%;" data-action="auth-tab" data-tab="signin">← Back to Sign In</button>
        </form>
      `;
      return;
    }

    const isReg = state.authTab === 'register';
    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
        <h2 style="font-size: 1.25rem; font-weight: 800;">${isReg ? 'Create Account' : 'Sign In to Zubby Teck'}</h2>
        <button class="icon-btn" data-action="close-overlays">✕</button>
      </div>

      <div class="auth-tabs">
        <button class="auth-tab ${!isReg ? 'active' : ''}" data-action="auth-tab" data-tab="signin">Sign In</button>
        <button class="auth-tab ${isReg ? 'active' : ''}" data-action="auth-tab" data-tab="register">Create Account</button>
      </div>

      <div class="social-auth-grid">
        <button type="button" class="social-btn" data-action="auth-tab" data-tab="google">${googleIcon}<span>Google</span></button>
        <button type="button" class="social-btn" data-action="auth-tab" data-tab="facebook">${fbIcon}<span>Facebook</span></button>
      </div>

      <div class="auth-divider">or continue with email</div>

      <form id="email-auth-form" data-mode="${isReg ? 'register' : 'signin'}">
        ${
          isReg
            ? `
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input name="name" class="form-input" required placeholder="Your full name" />
          </div>
          <div class="form-group">
            <label class="form-label">Phone Number</label>
            <input name="phone" class="form-input" type="tel" required placeholder="080..." />
          </div>`
            : ''
        }
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input name="email" class="form-input" type="email" required placeholder="you@gmail.com" />
        </div>
        <div class="form-group">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <label class="form-label">Password</label>
            ${!isReg ? `<button type="button" style="font-size: 0.78rem; color: var(--brand-primary); font-weight: 600; margin-bottom: 6px;" data-action="auth-tab" data-tab="forgot">Forgot password?</button>` : ''}
          </div>
          <input name="password" class="form-input" type="password" required minlength="6" placeholder="••••••••" />
        </div>
        <button type="submit" class="btn btn-primary" style="width: 100%;">${isReg ? 'Create Account' : 'Sign In'}</button>
      </form>
    `;
  }

  /* ========================================================================
     Cart & Wishlist Drawers
     ======================================================================== */
  function openOverlayDrawer(drawerId) {
    closeAllOverlays();
    document.getElementById('overlay')?.classList.add('open');
    document.getElementById(drawerId)?.classList.add('open');
  }

  function closeAllOverlays() {
    document.getElementById('overlay')?.classList.remove('open');
    document.getElementById('cart-drawer')?.classList.remove('open');
    document.getElementById('wishlist-drawer')?.classList.remove('open');
    document.getElementById('modal')?.classList.remove('open');
  }

  function renderCartDrawer() {
    const body = document.getElementById('cart-drawer-body');
    const footer = document.getElementById('cart-drawer-footer');
    if (!body || !footer) return;

    if (!state.cart.length) {
      body.innerHTML = `<div style="text-align: center; padding: 48px 16px;"><p style="font-weight: 700; margin-bottom: 6px;">Your cart is empty</p><p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 18px;">Explore laptops, iPhones, iPads, gaming &amp; audio.</p><a href="#/shop" class="btn btn-primary btn-sm" data-action="close-overlays">Start Shopping</a></div>`;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = state.cart
      .map(
        (item) => `
      <div class="cart-row">
        <img src="${item.image}" alt="${item.name}" class="cart-thumb" />
        <div style="flex: 1; min-width: 0;">
          <div style="display: flex; justify-content: space-between; gap: 8px;">
            <strong style="font-size: 0.88rem;">${item.name}</strong>
            <strong style="font-size: 0.86rem; white-space: nowrap;">${formatNaira(item.unitPrice * item.qty)}</strong>
          </div>
          <div style="font-size: 0.76rem; color: var(--text-muted); margin: 3px 0 8px;">${item.storage !== 'Standard' ? item.storage + ' • ' : ''}${item.color} • ${item.condition}</div>
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="display: inline-flex; align-items: center; gap: 10px; border: 1px solid var(--border-strong); border-radius: 99px; padding: 2px 10px;">
              <button data-action="cart-dec" data-key="${item.key}" style="font-weight: 700;">−</button>
              <span style="font-size: 0.82rem; font-weight: 700;">${item.qty}</span>
              <button data-action="cart-inc" data-key="${item.key}" style="font-weight: 700;">+</button>
            </div>
            <button data-action="cart-remove" data-key="${item.key}" style="font-size: 0.76rem; color: var(--text-muted); text-decoration: underline;">Remove</button>
          </div>
        </div>
      </div>`
      )
      .join('');

    const subtotal = getCartSubtotal();
    const delivery = STORE.deliveryFee;
    footer.innerHTML = `
      <div style="display: flex; justify-content: space-between; font-size: 0.86rem; color: var(--text-secondary); margin-bottom: 6px;"><span>Subtotal</span><span>${formatNaira(subtotal)}</span></div>
      <div style="display: flex; justify-content: space-between; font-size: 0.86rem; color: var(--text-secondary); margin-bottom: 12px;"><span>Delivery</span><span>${formatNaira(delivery)}</span></div>
      <div style="display: flex; justify-content: space-between; font-size: 1.06rem; font-weight: 900; padding-top: 10px; border-top: 1px solid var(--border); margin-bottom: 16px;"><span>Total</span><span>${formatNaira(subtotal + delivery)}</span></div>
      <div style="display: flex; flex-direction: column; gap: 9px;">
        <a href="#/checkout" class="btn btn-orange" style="width: 100%;" data-action="close-overlays">Proceed to Checkout</a>
        <a href="#/shop" class="btn btn-outline" style="width: 100%;" data-action="close-overlays">Continue Shopping</a>
      </div>
    `;
  }

  function renderWishlistDrawer() {
    const body = document.getElementById('wishlist-drawer-body');
    if (!body) return;
    if (!state.wishlist.length) {
      body.innerHTML = `<p style="text-align: center; padding: 48px 16px; color: var(--text-secondary);">No saved devices yet. Tap ♥ on any product to save it.</p>`;
      return;
    }
    body.innerHTML = state.wishlist
      .map((id) => {
        const p = getProduct(id);
        if (!p) return '';
        return `
          <div class="cart-row">
            <img src="${p.image}" alt="${p.name}" class="cart-thumb" />
            <div style="flex: 1;">
              <strong style="font-size: 0.88rem;">${p.name}</strong>
              <div style="font-size: 0.84rem; font-weight: 700; margin: 4px 0 8px;">${formatNaira(p.price)}</div>
              <div style="display: flex; gap: 8px;">
                <a href="#/product/${p.id}" class="btn btn-primary btn-sm" data-action="close-overlays">View</a>
                <button class="btn btn-outline btn-sm" data-action="toggle-wishlist" data-id="${p.id}">Remove</button>
              </div>
            </div>
          </div>`;
      })
      .join('');
  }

  /* ========================================================================
     SPA Router
     ======================================================================== */
  function parseRoute() {
    const raw = (window.location.hash || '#/').replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean);
    if (!parts.length) return { route: 'home', param: null };
    return { route: parts[0], param: parts[1] || null };
  }

  function renderApp(preserveScroll = false) {
    const { route, param } = parseRoute();
    if (route !== state.lastRoute) {
      state.deptQuery = '';
      state.deptSort = 'featured';
      if (route === 'shop' && !state._keepShopFilterOnce) state.filters = defaultFilters();
      state._keepShopFilterOnce = false;
      state.lastRoute = route;
    }

    state.route = route;
    stopHomeAnimations();

    const root = document.getElementById('app-root');
    if (!root) return;

    if (route === 'shop') {
      root.innerHTML = renderShopPage();
    } else if (route === 'hot-deals') {
      root.innerHTML = renderDepartmentPage('hot-deals', {
        eyebrow: 'ZUBBY TECK DEALS',
        title: 'Hot Deals',
        desc: 'Best Naira price drops across laptops, iPhones, iPads, consoles, and accessories.'
      });
    } else if (route === 'new-arrivals') {
      root.innerHTML = renderDepartmentPage('new-arrivals', {
        eyebrow: 'FRESH STOCK · 2026',
        title: 'New Arrivals',
        desc: 'Latest 2026 MacBooks, iPhone 18 & 17 series, Apple iPads, and freshly landed gadgets.'
      });
    } else if (route === 'iphones') {
      root.innerHTML = renderDepartmentPage('iphones', {
        eyebrow: 'APPLE IPHONES · X TO 18 PRO MAX',
        title: 'iPhones',
        desc: 'Factory-unlocked Brand New Sealed (with retail box) and clean UK Used iPhones.'
      });
    } else if (route === 'ipads') {
      root.innerHTML = renderDepartmentPage('ipads', {
        eyebrow: 'APPLE IPAD LINEUP',
        title: 'iPads',
        desc: 'iPad Pro M5 & M4, iPad Air M3, and iPad 11th Gen — Brand New & UK Used with live storage pricing.'
      });
    } else if (route === 'smartphones') {
      root.innerHTML = renderDepartmentPage('smartphones', {
        eyebrow: 'ANDROID FLAGSHIPS',
        title: 'Android Smartphones',
        desc: 'Factory-unlocked Samsung Galaxy S25 Ultra, S24 Ultra, S23 Ultra, Z Flip 6, and Galaxy A55.'
      });
    } else if (route === 'laptops') {
      root.innerHTML = renderDepartmentPage('laptops', {
        eyebrow: 'MACBOOKS (2019–2026) · HP · DELL · LENOVO',
        title: 'Mac & Laptops',
        desc: 'Featured MacBooks, HP Spectre & EliteBook, Dell XPS & Latitude, and Lenovo ThinkPad.'
      });
    } else if (route === 'audio') {
      root.innerHTML = renderDepartmentPage('audio', {
        eyebrow: 'ORAIMO · ITEL · AIRPODS · SONY',
        title: 'Audio',
        desc: 'Oraimo FreePods ANC, itel BudsAce, Apple AirPods Pro 2, AirPods 4, and Sony WH-1000XM5.'
      });
    } else if (route === 'gaming') {
      root.innerHTML = renderDepartmentPage('gaming', {
        eyebrow: 'PLAYSTATION 5 · PS4 PRO · CONTROLLERS · RTX',
        title: 'Gaming',
        desc: 'PlayStation 5 Slim, PS4 Pro, DualSense controllers, HyperX headsets, and ASUS ROG gaming laptops.'
      });
    } else if (route === 'accessories') {
      root.innerHTML = renderDepartmentPage('accessories', {
        eyebrow: 'POWER BANKS · CHARGERS · HUBS · SLEEVES',
        title: 'Accessories',
        desc: 'Original Apple 20W chargers, Oraimo 20,000mAh power banks, Anker GaN kits, USB-C hubs, and laptop sleeves.'
      });
    } else if (route === 'product' && param) {
      root.innerHTML = renderProductDetailPage(param);
    } else if (route === 'checkout') {
      root.innerHTML = renderCheckoutPage();
    } else if (route === 'about') {
      root.innerHTML = renderAboutPage();
    } else {
      root.innerHTML = renderHomePage();
      startHomeAnimations();
    }

    document.querySelectorAll('[data-route]').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-route') === route);
    });
    document.getElementById('mobile-nav')?.classList.remove('open');
    if (!preserveScroll) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ========================================================================
     Delegated Events
     ======================================================================== */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.getAttribute('data-action');
    const id = el.getAttribute('data-id');

    if (action === 'hero-step') {
      const dir = parseInt(el.getAttribute('data-dir'), 10);
      state.heroIndex = (state.heroIndex + dir + HERO_SLIDES.length) % HERO_SLIDES.length;
      updateHeroSlideUI();
    } else if (action === 'hero-goto') {
      state.heroIndex = parseInt(el.getAttribute('data-idx'), 10);
      updateHeroSlideUI();
    } else if (action === 'scroll-carousel') {
      const target = document.getElementById(el.getAttribute('data-target'));
      const dir = parseInt(el.getAttribute('data-dir'), 10);
      if (target) target.scrollBy({ left: dir * 320, behavior: 'smooth' });
    } else if (action === 'go-product') {
      if (e.target.closest('[data-action="toggle-wishlist"]')) return;
      window.location.hash = `#/product/${id}`;
    } else if (action === 'quick-add') {
      e.stopPropagation();
      addVariantToCart(id, {}, true);
    } else if (action === 'toggle-wishlist') {
      e.stopPropagation();
      toggleWishlist(id);
    } else if (action === 'shop-all-laptops') {
      e.preventDefault();
      state.filters = defaultFilters();
      state.filters.categories = ['laptops'];
      state._keepShopFilterOnce = true;
      window.location.hash = '#/shop';
    } else if (action === 'clear-filters') {
      state.filters = defaultFilters();
      renderApp(true);
    } else if (action === 'clear-dept-search') {
      state.deptQuery = '';
      renderApp(true);
    } else if (action === 'toggle-mobile-filters') {
      state.mobileFilterOpen = !state.mobileFilterOpen;
      renderApp(true);
    } else if (action === 'pdp-storage') {
      state.pdp.storage = el.getAttribute('data-val');
      renderApp(true);
    } else if (action === 'pdp-condition') {
      state.pdp.condition = el.getAttribute('data-val');
      renderApp(true);
    } else if (action === 'pdp-color') {
      state.pdp.color = el.getAttribute('data-val');
      renderApp(true);
    } else if (action === 'pdp-qty') {
      state.pdp.qty = Math.max(1, state.pdp.qty + parseInt(el.getAttribute('data-dir'), 10));
      renderApp(true);
    } else if (action === 'pdp-add-cart') {
      addVariantToCart(state.pdp.productId, state.pdp, true);
    } else if (action === 'pdp-buy-now') {
      addVariantToCart(state.pdp.productId, state.pdp, false);
      window.location.hash = '#/checkout';
    } else if (action === 'cart-inc') {
      updateCartQty(el.getAttribute('data-key'), 1);
    } else if (action === 'cart-dec') {
      updateCartQty(el.getAttribute('data-key'), -1);
    } else if (action === 'cart-remove') {
      removeCartItem(el.getAttribute('data-key'));
    } else if (action === 'auth-tab') {
      state.authTab = el.getAttribute('data-tab');
      renderAccountModal();
    } else if (action === 'auth-signout') {
      state.user = null;
      saveJSON(USER_KEY, null);
      updateAccountHeader();
      showToast('Signed out');
      closeAllOverlays();
    } else if (action === 'close-overlays') {
      closeAllOverlays();
    } else if (action === 'toggle-faq') {
      el.closest('.faq-item')?.classList.toggle('open');
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (!t) return;
    if (t.matches('[data-filter]')) {
      const group = t.getAttribute('data-filter');
      const val = t.value;
      const arr = state.filters[group];
      if (t.checked && !arr.includes(val)) arr.push(val);
      if (!t.checked) state.filters[group] = arr.filter((x) => x !== val);
      renderApp(true);
    } else if (t.id === 'shop-sort-select') {
      state.filters.sortBy = t.value;
      renderApp(true);
    } else if (t.id === 'dept-sort-select') {
      state.deptSort = t.value;
      renderApp(true);
    } else if (t.matches('[data-action="checkout-delivery"]')) {
      state.checkout.deliveryMethod = t.value;
      renderApp(true);
    } else if (t.matches('[data-action="checkout-payment"]')) {
      state.checkout.paymentMethod = t.value;
      renderApp(true);
    }
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (!t) return;
    if (t.id === 'price-range-slider') {
      state.filters.maxPrice = parseInt(t.value, 10);
      const lbl = document.getElementById('price-range-label');
      if (lbl) lbl.textContent = `Up to ${formatNaira(state.filters.maxPrice)}`;
      clearTimeout(state._sliderTimer);
      state._sliderTimer = setTimeout(() => renderApp(true), 140);
    } else if (t.id === 'shop-search-input') {
      state.filters.query = t.value;
      clearTimeout(state._searchTimer);
      state._searchTimer = setTimeout(() => {
        const pos = t.selectionStart;
        renderApp(true);
        const fresh = document.getElementById('shop-search-input');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      }, 200);
    } else if (t.id === 'dept-search-input') {
      state.deptQuery = t.value;
      clearTimeout(state._deptSearchTimer);
      state._deptSearchTimer = setTimeout(() => {
        const pos = t.selectionStart;
        renderApp(true);
        const fresh = document.getElementById('dept-search-input');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      }, 200);
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target && e.target.id === 'global-search-form') {
      e.preventDefault();
      const q = (document.getElementById('global-search-input')?.value || '').trim();
      state.filters = defaultFilters();
      state.filters.query = q;
      state._keepShopFilterOnce = true;
      if (state.route === 'shop') renderApp();
      else window.location.hash = '#/shop';
    } else if (e.target && e.target.id === 'email-auth-form') {
      e.preventDefault();
      const fd = new FormData(e.target);
      const email = String(fd.get('email') || '').trim();
      const name = String(fd.get('name') || email.split('@')[0]).trim();
      const phone = String(fd.get('phone') || '').trim();
      state.user = { name, email, phone, provider: 'Email' };
      saveJSON(USER_KEY, state.user);
      updateAccountHeader();
      showToast(`Welcome, ${name}!`);
      closeAllOverlays();
    } else if (e.target && e.target.id === 'social-auth-form') {
      e.preventDefault();
      const fd = new FormData(e.target);
      const prov = e.target.getAttribute('data-provider') || 'Google';
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      state.user = { name, email, phone: '', provider: prov };
      saveJSON(USER_KEY, state.user);
      updateAccountHeader();
      showToast(`Connected with ${prov} as ${name}`);
      closeAllOverlays();
    } else if (e.target && e.target.id === 'forgot-auth-form') {
      e.preventDefault();
      const fd = new FormData(e.target);
      showToast(`Recovery link sent to ${fd.get('email')}`);
      state.authTab = 'signin';
      renderAccountModal();
    } else if (e.target && e.target.id === 'full-checkout-form') {
      e.preventDefault();
      const fd = new FormData(e.target);
      const ref = 'ZT-' + Math.floor(100000 + Math.random() * 900000);
      const deliveryLabel =
        state.checkout.deliveryMethod === 'pickup' ? 'Pickup at Zubby Teck Store (FREE)' : `Standard Delivery (${formatNaira(STORE.deliveryFee)})`;
      const paymentLabel =
        state.checkout.paymentMethod === 'whatsapp' ? 'Order via WhatsApp' : 'Pay on Delivery (Owerri)';
      const subtotal = getCartSubtotal();
      const deliveryFee = state.checkout.deliveryMethod === 'pickup' ? 0 : STORE.deliveryFee;
      const total = subtotal + deliveryFee;

      const itemsText = state.cart
        .map((c) => `• ${c.qty}× ${c.name} (${c.storage !== 'Standard' ? c.storage + ', ' : ''}${c.color}, ${c.condition}) — ${formatNaira(c.unitPrice * c.qty)}`)
        .join('\n');

      const waUrl = `https://wa.me/${STORE.phoneRaw}?text=${encodeURIComponent(
        `Hello ZUBBY TECK! New Order ${ref}\n\n${itemsText}\n\nDelivery: ${deliveryLabel}\nPayment: ${paymentLabel}\nTotal: ${formatNaira(total)}\n\nCustomer: ${fd.get('fullName')}\nPhone: ${fd.get('phone')}\nAddress: ${fd.get('address')}, ${fd.get('city')}, ${fd.get('state')}`
      )}`;

      state.orders.unshift({ ref, total, payment: paymentLabel, date: new Date().toLocaleDateString('en-NG') });
      saveJSON(ORDERS_KEY, state.orders.slice(0, 20));
      state.cart = [];
      saveJSON(CART_KEY, state.cart);
      updateBadges();
      renderCartDrawer();

      if (state.checkout.paymentMethod === 'whatsapp') window.open(waUrl, '_blank', 'noopener');

      const root = document.getElementById('app-root');
      if (root) {
        root.innerHTML = `
          <section class="section">
            <div class="container" style="max-width: 600px; text-align: center; padding: 48px 20px;">
              <div style="width: 64px; height: 64px; margin: 0 auto 18px; border-radius: 50%; background: rgba(22,163,74,0.14); color: var(--emerald); display: flex; align-items: center; justify-content: center; font-size: 1.8rem; font-weight: 900;">✓</div>
              <h1 class="section-title" style="margin-bottom: 10px;">Order Confirmed · ${ref}</h1>
              <p style="color: var(--text-secondary); margin-bottom: 22px;">
                Thank you, <strong>${fd.get('fullName')}</strong>! Your Zubby Teck order (<strong>${paymentLabel}</strong> · <strong>${deliveryLabel}</strong>) totaling <strong>${formatNaira(total)}</strong> has been received.
              </p>
              <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-orange">Confirm on WhatsApp (09013007188)</a>
                <a href="#/shop" class="btn btn-outline">Continue Shopping</a>
              </div>
            </div>
          </section>
        `;
      }
    }
  });

  // Global Header Triggers
  document.getElementById('open-account-btn')?.addEventListener('click', () => openAccountModal('signin'));
  document.getElementById('open-cart-btn')?.addEventListener('click', () => { renderCartDrawer(); openOverlayDrawer('cart-drawer'); });
  document.getElementById('close-cart-btn')?.addEventListener('click', closeAllOverlays);
  document.getElementById('open-wishlist-btn')?.addEventListener('click', () => { renderWishlistDrawer(); openOverlayDrawer('wishlist-drawer'); });
  document.getElementById('close-wishlist-btn')?.addEventListener('click', closeAllOverlays);
  document.getElementById('overlay')?.addEventListener('click', closeAllOverlays);
  document.getElementById('mobile-menu-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('mobile-nav')?.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    const nav = document.getElementById('mobile-nav');
    if (nav && nav.classList.contains('open') && !e.target.closest('#mobile-nav') && !e.target.closest('#mobile-menu-btn')) {
      nav.classList.remove('open');
    }
  });

  window.addEventListener('hashchange', () => renderApp(false));

  updateAccountHeader();
  updateBadges();
  renderCartDrawer();
  renderWishlistDrawer();
  renderApp(false);
})();
