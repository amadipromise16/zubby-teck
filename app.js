/**
 * ZUBBY TECK — Full E-Commerce Storefront SPA Controller
 *
 * - Home: Full-width pure 3D Hero (floating transparent copy), Flagship Line-up, Dark Categories, Bestsellers, @ZUBBYTECK Gallery
 * - Shop (#/shop): Full Left Filter Sidebar (Category, Brand, Price Range, Storage, Condition, Clear Filters) + Search + Sort
 * - Department Pages (#/iphones, #/smartphones, #/laptops, #/audio, #/gaming, #/accessories): Clean full-width grids (NO left filter sidebar)
 * - Product Detail Page (#/product/:id): Live Storage (64GB–1TB), Condition (Brand New w/ Retail Carton vs UK Used Device-Only), & Live Color Switching
 * - Checkout (#/checkout): Pickup at Zubby Teck Store, Pay on Delivery (Owerri), & Order via WhatsApp (09013007188)
 */

(function initZubbyApp() {
  const PRODUCTS = window.ZUBBY_PRODUCTS || [];
  const STORE = window.ZUBBY_STORE;
  const REVIEWS = window.ZUBBY_REVIEWS || [];
  const FAQS = window.ZUBBY_FAQS || [];
  const formatNaira = window.formatNaira;
  const getVariantPricing = window.getVariantPricing;
  const getColorVisual = window.getColorVisual;

  const CART_KEY = 'zubby_teck_cart_v3';
  const WISHLIST_KEY = 'zubby_teck_wishlist_v3';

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
    cart: loadJSON(CART_KEY, []),
    wishlist: loadJSON(WISHLIST_KEY, []),
    compareIds: [],
    filters: defaultFilters(),
    mobileFilterOpen: false,
    pdp: {
      productId: null,
      storage: null,
      condition: null,
      color: null,
      qty: 1,
      galleryIdx: 0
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
    showToast(`Added ${p.name} (${storage !== 'Standard' ? storage + ' · ' : ''}${condition})`);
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
    if (state.route === 'checkout') renderApp();
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((c) => c.key !== key);
    saveJSON(CART_KEY, state.cart);
    updateBadges();
    renderCartDrawer();
    if (state.route === 'checkout') renderApp();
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

  function toggleCompare(productId) {
    const idx = state.compareIds.indexOf(productId);
    if (idx === -1) {
      if (state.compareIds.length >= 3) {
        showToast('You can compare up to 3 devices at once');
        renderApp();
        return;
      }
      state.compareIds.push(productId);
    } else {
      state.compareIds.splice(idx, 1);
    }
    updateCompareBar();
  }

  function updateCompareBar() {
    const bar = document.getElementById('compare-bar');
    const txt = document.getElementById('compare-count-text');
    if (!bar || !txt) return;
    txt.textContent = `${state.compareIds.length} device${state.compareIds.length === 1 ? '' : 's'} selected`;
    bar.classList.toggle('open', state.compareIds.length > 0);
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

  function heartSVG(filled) {
    return filled
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
  }

  function renderProductCard(p, opts = {}) {
    const isWished = state.wishlist.includes(p.id);
    const isCompared = state.compareIds.includes(p.id);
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
          <h3 class="product-name" data-action="go-product" data-id="${p.id}">${p.name}</h3>
          <p class="product-sub">${p.subtitle} • ${p.defaultCondition}</p>
          <div class="product-price-line">
            <span class="price-from">FROM</span>
            <span class="price-now">${formatNaira(price)}</span>
            ${originalPrice ? `<span class="price-was">${formatNaira(originalPrice)}</span>` : ''}
          </div>
          <div class="card-btn-row">
            <button class="btn btn-primary btn-sm" data-action="quick-add" data-id="${p.id}">Add to Cart</button>
            <a href="#/product/${p.id}" class="btn btn-outline btn-sm">View</a>
          </div>
          ${
            opts.hideCompare
              ? ''
              : `<label class="card-compare-row">
                  <input type="checkbox" data-action="toggle-compare" data-id="${p.id}" ${isCompared ? 'checked' : ''} />
                  <span>Compare</span>
                </label>`
          }
        </div>
      </article>
    `;
  }

  /* ========================================================================
     1. HOME PAGE
     ======================================================================== */
  function renderHomePage() {
    const flagshipIphones = PRODUCTS.filter((p) => p.flagship).slice(0, 3);
    const trendingProducts = PRODUCTS.filter((p) => p.trending).slice(0, 4);

    const categoryCards = [
      { title: 'iPhones', sub: 'iPhone X to 18 Pro Max', img: './assets/iphone-18-burgundy.jpg', route: '#/iphones' },
      { title: 'Smartphones', sub: 'Samsung Galaxy S25, S24 & Z Flip', img: './assets/samsung-s25-ultra.jpg', route: '#/smartphones' },
      { title: 'Mac & Laptops', sub: 'MacBooks 2019–2026, HP & Dell', img: './assets/macbook-spaceblack.jpg', route: '#/laptops' },
      { title: 'Audio', sub: 'Oraimo, itel, AirPods & Sony', img: './assets/oraimo-freepods.svg', route: '#/audio' },
      { title: 'Gaming', sub: 'PS5 Slim, PS4 Pro & DualSense', img: './assets/ps5-slim.svg', route: '#/gaming' },
      { title: 'Accessories', sub: 'Anker, Oraimo Power Banks & Chargers', img: './assets/tech-accessories.jpg', route: '#/accessories' }
    ];

    const galleryTiles = [
      { img: './assets/iphone-18-burgundy.jpg', id: 'iphone-18-pro-max' },
      { img: './assets/macbook-spaceblack.jpg', id: 'macbook-pro-2026-m5' },
      { img: './assets/oraimo-freepods.svg', id: 'oraimo-freepods-4' },
      { img: './assets/ps5-slim.svg', id: 'ps5-slim-1tb' },
      { img: './assets/hp-elitebook-silver.jpg', id: 'hp-elitebook-840-g10' }
    ];

    return `
      <!-- FULL-WIDTH 3D HERO — Transparent Floating Copy Over Live Opening MacBook & Rotating iPhone -->
      <section class="hero-3d-section" aria-label="Zubby Teck Hero Showcase">
        <div class="hero-3d-canvas-wrap" id="hero-3d-mount"></div>
        <div class="hero-3d-fade"></div>

        <div class="hero-floating-hud">
          <div class="container hero-floating-inner">
            <div class="hero-trust-pill-wrap">
              <span class="hero-pill-dot"></span>
              <span id="hero-trust-pill">Trusted for quality laptops &amp; phones across Nigeria</span>
            </div>

            <div class="hero-bottom-row">
              <div class="hero-float-text">
                <h1 class="hero-title" id="hero-ad-title">Original Laptops. Built for Real Work.</h1>
                <p class="hero-desc" id="hero-ad-desc">
                  Shop clean Brand New and UK Used MacBooks, Dell, HP, and Lenovo laptops from Zubby Teck — tested, reliable, and ready for delivery.
                </p>
                <div class="hero-cta-row">
                  <a href="#/laptops" class="btn btn-orange">Shop Laptops</a>
                  <a href="#/iphones" class="btn btn-outline">Explore Phones</a>
                </div>
              </div>

              <div class="hero-controls">
                <div class="hero-scene-tabs">
                  ${window.ZubbyHero3D.SCENES.map(
                    (s, i) => `
                    <button class="hero-scene-btn ${i === 0 ? 'active' : ''}" data-action="hero-scene" data-scene="${i}">
                      ${s.label}
                    </button>`
                  ).join('')}
                </div>
                <div class="hero-progress-track">
                  <div class="hero-progress-fill" id="hero-progress-fill"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FLAGSHIP IPHONE LINE-UP -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow">FLAGSHIP LINE-UP</div>
              <h2 class="section-title">Find Your Next iPhone.</h2>
              <p class="section-subtitle">Explore our latest and most popular iPhone models — Brand New &amp; UK Used.</p>
            </div>
            <a href="#/iphones" class="underline-link">View all iPhones</a>
          </div>
          <div class="product-grid cols-3">
            ${flagshipIphones.map((p) => renderProductCard(p)).join('')}
          </div>
        </div>
      </section>

      <!-- SHOP BY CATEGORY — DARK CARDS -->
      <section class="section" style="padding-top: 12px;">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow">BROWSE</div>
              <h2 class="section-title">Shop by Category</h2>
            </div>
            <a href="#/shop" class="underline-link">Open Full Shop</a>
          </div>
          <div class="category-showcase-grid">
            ${categoryCards
              .map(
                (c) => `
              <a href="${c.route}" class="category-dark-card">
                <div class="category-dark-media">
                  <img src="${c.img}" alt="${c.title}" loading="lazy" />
                </div>
                <div>
                  <div class="category-dark-title">${c.title}</div>
                  <div class="category-dark-sub">${c.sub}</div>
                </div>
              </a>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- POPULAR AT ZUBBY TECK -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow orange">BESTSELLERS</div>
              <h2 class="section-title">Popular at Zubby Teck.</h2>
              <p class="section-subtitle">The gadgets our customers are buying the most this month.</p>
            </div>
            <a href="#/shop" class="underline-link">Shop All (${PRODUCTS.length})</a>
          </div>
          <div class="product-grid">
            ${trendingProducts.map((p) => renderProductCard(p)).join('')}
          </div>
        </div>
      </section>

      <!-- @ZUBBYTECK GALLERY -->
      <section class="section" style="padding-top: 10px;">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow">@ZUBBYTECK</div>
              <h2 class="section-title">Follow Zubby Teck</h2>
              <p class="section-subtitle">See the latest arrivals, deals and gadget drops.</p>
            </div>
            <a href="https://wa.me/${STORE.phoneRaw}" target="_blank" rel="noopener" class="underline-link">Message Us</a>
          </div>
          <div class="follow-grid">
            ${galleryTiles
              .map(
                (t) => `
              <a href="#/product/${t.id}" class="follow-tile">
                <img src="${t.img}" alt="Zubby Teck arrival" loading="lazy" />
              </a>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- CUSTOMER REVIEWS -->
      <section class="section" style="padding-top: 10px;">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-eyebrow orange">VERIFIED BUYERS</div>
              <h2 class="section-title">Trusted Across Nigeria.</h2>
              <p class="section-subtitle">Pay on Delivery (Owerri), Pickup at Zubby Teck Store, and fast nationwide shipping.</p>
            </div>
            <a href="#/about" class="underline-link">About Zubby Teck</a>
          </div>
          <div class="reviews-grid">
            ${REVIEWS.map(
              (r) => `
              <div class="review-card">
                <div style="color: var(--orange); font-size: 0.9rem;">★★★★★</div>
                <p style="font-size: 0.87rem; color: var(--text-secondary); flex: 1;">“${r.text}”</p>
                <div style="font-size: 0.74rem; font-weight: 700; color: var(--orange);">Verified · ${r.product}</div>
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
     2A. SHOP PAGE ONLY — Full Left Sidebar Filters (Category, Brand, Price, Storage, Condition)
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

    if (f.sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (f.sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (f.sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }

  function renderShopPage() {
    const f = state.filters;
    const filtered = getShopFilteredProducts();

    const categoryOpts = [
      { id: 'iphones', label: 'iPhones' },
      { id: 'smartphones', label: 'Smartphones (Samsung)' },
      { id: 'laptops', label: 'Mac & Laptops' },
      { id: 'audio', label: 'Audio' },
      { id: 'gaming', label: 'Gaming' },
      { id: 'accessories', label: 'Accessories' }
    ];
    const brandOpts = ['Apple', 'Samsung', 'HP', 'Dell', 'Lenovo', 'Sony', 'Oraimo', 'itel', 'ASUS', 'HyperX', 'Anker'];
    const storageOpts = ['64GB', '128GB', '256GB', '512GB', '1TB'];
    const conditionOpts = ['Brand New', 'UK Used'];

    return `
      <section class="section" style="padding-top: 30px;">
        <div class="container">
          <div class="shop-top-bar">
            <div class="shop-search-box">
              <svg class="search-icon-abs" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
              <input
                type="search"
                id="shop-search-input"
                class="pill-search-input"
                value="${f.query.replace(/"/g, '&quot;')}"
                placeholder="Search iPhone, Samsung, HP, Dell, MacBook, PS5, Oraimo, itel..."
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

          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 20px;">
            Showing <strong>${filtered.length}</strong> of ${PRODUCTS.length} products
          </p>

          <div class="shop-layout">
            <!-- LEFT FILTER SIDEBAR (Strictly on Shop Page Only!) -->
            <aside class="filter-sidebar ${state.mobileFilterOpen ? 'mobile-open' : ''}">
              <h2 style="font-size: 1.05rem; font-weight: 800; margin-bottom: 18px;">Filters</h2>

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
                <input
                  type="range"
                  id="price-range-slider"
                  class="price-slider"
                  min="15000"
                  max="3000000"
                  step="15000"
                  value="${f.maxPrice}"
                />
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
                  ? `<div class="product-grid cols-3">${filtered.map((p) => renderProductCard(p)).join('')}</div>`
                  : `
                <div style="text-align: center; padding: 64px 20px; border: 1px solid var(--border); border-radius: var(--radius-lg);">
                  <h3 style="margin-bottom: 8px;">No matching gadgets found</h3>
                  <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 18px;">
                    Try clearing one of your selected filters or adjusting the price range.
                  </p>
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
     2B. CLEAN FULL-WIDTH DEPARTMENT PAGES (NO Left Filter Sidebar!)
         iPhones · Smartphones · Mac & Laptops · Audio · Gaming · Accessories
     ======================================================================== */
  function renderDepartmentPage(category, header) {
    let items = PRODUCTS.filter((p) => {
      if (p.category !== category) return false;
      // On Mac & Laptops, keep a clean curated showcase while full HP/Dell/Lenovo catalog lives in Shop
      if (category === 'laptops' && p.shopOnly) return false;
      return true;
    });

    if (state.deptQuery.trim()) {
      const q = state.deptQuery.trim().toLowerCase();
      items = items.filter((p) =>
        `${p.name} ${p.brand} ${p.subtitle} ${p.description}`.toLowerCase().includes(q)
      );
    }

    if (state.deptSort === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
    else if (state.deptSort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);
    else if (state.deptSort === 'rating') items = [...items].sort((a, b) => b.rating - a.rating);

    return `
      <section class="section" style="padding-top: 32px;">
        <div class="container">
          <div class="section-header" style="margin-bottom: 22px;">
            <div>
              <div class="section-eyebrow orange">${header.eyebrow}</div>
              <h1 class="section-title">${header.title}</h1>
              <p class="section-subtitle">${header.desc}</p>
            </div>
            ${
              category === 'laptops'
                ? `<a href="#/shop" class="btn btn-outline btn-sm" data-action="shop-all-laptops">Filter All HP, Dell &amp; Lenovo in Shop →</a>`
                : `<a href="#/shop" class="underline-link">Advanced Filters in Shop →</a>`
            }
          </div>

          <div class="shop-top-bar">
            <div class="shop-search-box">
              <svg class="search-icon-abs" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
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

          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 20px;">
            Showing <strong>${items.length}</strong> ${header.title.toLowerCase()}
          </p>

          ${
            items.length
              ? `<div class="product-grid">${items.map((p) => renderProductCard(p)).join('')}</div>`
              : `
            <div style="text-align: center; padding: 54px 20px; border: 1px solid var(--border); border-radius: var(--radius-lg);">
              <h3 style="margin-bottom: 8px;">No matches in ${header.title}</h3>
              <button class="btn btn-primary btn-sm" data-action="clear-dept-search">Show All ${header.title}</button>
            </div>`
          }
        </div>
      </section>
    `;
  }

  /* ========================================================================
     3. PRODUCT DETAIL PAGE — Live Color Switching + Brand New Carton vs UK Used!
     ======================================================================== */
  function renderProductDetailPage(productId) {
    const p = getProduct(productId) || PRODUCTS[0];

    if (state.pdp.productId !== p.id) {
      state.pdp = {
        productId: p.id,
        storage: p.defaultStorage || 'Standard',
        condition: p.defaultCondition || 'Brand New',
        color: (p.colors && p.colors[0]) || 'Default',
        qty: 1,
        galleryIdx: 0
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
      <section class="section" style="padding-top: 28px;">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Home</a> / <a href="#/shop">Shop</a> / <span>${p.name}</span>
          </div>

          <div class="pdp-grid">
            <!-- Left Dynamic Stage: Updates Color Live + Shows Retail Box Carton ONLY for Brand New! -->
            <div class="pdp-gallery">
              <div class="pdp-stage-wrap ${showCarton ? 'with-box' : ''}">
                <img
                  src="${colorVis.img}"
                  alt="${p.name} in ${state.pdp.color}"
                  class="pdp-device-img"
                  style="filter: ${colorVis.filter};"
                />
                ${
                  showCarton
                    ? `
                  <div class="retail-carton ${p.boxTheme || 'apple-light'}" aria-label="Brand New Sealed Retail Box">
                    <span class="carton-seal-tag">SEALED BOX</span>
                    <div>
                      <div class="carton-brand">${p.brand}</div>
                      <div class="carton-model">${p.name}</div>
                    </div>
                    <div class="carton-sub">
                      ${state.pdp.storage !== 'Standard' ? state.pdp.storage + ' · ' : ''}${state.pdp.color}
                    </div>
                  </div>`
                    : ''
                }
              </div>

              <div class="pdp-condition-badge ${showCarton ? 'brand-new' : ''}">
                ${showCarton ? '✓ Brand New · Includes Sealed Retail Carton' : '✓ UK Used · Clean Device Only (No Carton)'}
              </div>
            </div>

            <!-- Right Configuration & Dynamic Live Pricing -->
            <div class="pdp-info">
              <div style="display: flex; align-items: center; gap: 8px; font-size: 0.86rem;">
                <span style="color: var(--orange);">★★★★★</span>
                <span style="color: var(--text-muted);">${p.rating.toFixed(1)} (${p.reviews} reviews)</span>
              </div>

              <h1>${p.name}</h1>
              <div class="pdp-stock">✓ In stock — ready to ship or pickup at Zubby Teck Store</div>

              <div class="pdp-price-wrap">
                <span class="pdp-price">${formatNaira(price)}</span>
                ${originalPrice ? `<span class="pdp-old-price">${formatNaira(originalPrice)}</span>` : ''}
              </div>

              <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 22px;">${p.description}</p>

              <!-- Storage Selector -->
              ${
                p.storages && p.storages[0] !== 'Standard'
                  ? `
                <div class="variant-block">
                  <span class="variant-label">Storage — <strong>${state.pdp.storage}</strong></span>
                  <div class="variant-pills">
                    ${p.storages
                      .map(
                        (st) => `
                      <button
                        class="variant-pill ${state.pdp.storage === st ? 'active' : ''}"
                        data-action="pdp-storage"
                        data-val="${st}"
                      >${st}</button>`
                      )
                      .join('')}
                  </div>
                </div>`
                  : ''
              }

              <!-- Condition Selector (Switches Price AND Retail Box Presentation Live!) -->
              <div class="variant-block">
                <span class="variant-label">Condition — <strong>${state.pdp.condition}</strong></span>
                <div class="variant-pills">
                  ${p.conditions
                    .map(
                      (cd) => `
                    <button
                      class="variant-pill ${state.pdp.condition === cd ? 'active' : ''}"
                      data-action="pdp-condition"
                      data-val="${cd}"
                    >${cd}</button>`
                    )
                    .join('')}
                </div>
              </div>

              <!-- Color Selector (Visually Changes Device Finish Live!) -->
              ${
                p.colors && p.colors.length
                  ? `
                <div class="variant-block">
                  <span class="variant-label">Color — <strong>${state.pdp.color}</strong></span>
                  <div class="variant-pills">
                    ${p.colors
                      .map(
                        (col) => `
                      <button
                        class="variant-pill ${state.pdp.color === col ? 'active' : ''}"
                        data-action="pdp-color"
                        data-val="${col}"
                      >${col}</button>`
                      )
                      .join('')}
                  </div>
                </div>`
                  : ''
              }

              <!-- Quantity -->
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
              <a
                href="https://wa.me/${STORE.phoneRaw}?text=${waText}"
                target="_blank"
                rel="noopener"
                class="btn btn-outline"
                style="width: 100%;"
              >
                Order via WhatsApp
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
            <div style="margin-top: 64px;">
              <div class="section-header">
                <h2 class="section-title">You May Also Like</h2>
                <a href="#/shop" class="underline-link">Browse Shop</a>
              </div>
              <div class="product-grid">${related.map((r) => renderProductCard(r)).join('')}</div>
            </div>`
              : ''
          }
        </div>
      </section>
    `;
  }

  /* ========================================================================
     4. CHECKOUT PAGE
     ======================================================================== */
  function renderCheckoutPage() {
    if (!state.cart.length) {
      return `
        <section class="section">
          <div class="container" style="text-align: center; padding: 64px 20px;">
            <h1 class="section-title" style="margin-bottom: 10px;">Your cart is empty</h1>
            <p class="section-subtitle" style="margin-bottom: 24px;">Add an iPhone, MacBook, laptop, console, or accessory to check out.</p>
            <a href="#/shop" class="btn btn-orange">Browse Zubby Teck Shop</a>
          </div>
        </section>
      `;
    }

    const subtotal = getCartSubtotal();
    const deliveryFee = state.checkout.deliveryMethod === 'pickup' ? 0 : STORE.deliveryFee;
    const total = subtotal + deliveryFee;

    return `
      <section class="section" style="padding-top: 28px;">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Home</a> / <a href="#/shop">Shop</a> / <span>Checkout</span>
          </div>
          <h1 class="section-title" style="margin-bottom: 26px;">Checkout</h1>

          <form id="full-checkout-form" class="checkout-grid">
            <div>
              <div class="checkout-card">
                <h2>Customer Information</h2>
                <div class="form-grid-2">
                  <div class="form-group">
                    <label class="form-label">Full Name</label>
                    <input name="fullName" class="form-input" required placeholder="e.g. Chinedu Okafor" />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Phone Number</label>
                    <input name="phone" class="form-input" type="tel" required placeholder="080..." />
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Email</label>
                  <input name="email" class="form-input" type="email" placeholder="you@example.com" />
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
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="standard"
                    data-action="checkout-delivery"
                    ${state.checkout.deliveryMethod === 'standard' ? 'checked' : ''}
                  />
                  <span>Standard Delivery — Owerri / Lagos: 1–2 days, Other states: 2–5 days (${formatNaira(STORE.deliveryFee)})</span>
                </label>

                <label class="radio-option ${state.checkout.deliveryMethod === 'pickup' ? 'selected' : ''}">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="pickup"
                    data-action="checkout-delivery"
                    ${state.checkout.deliveryMethod === 'pickup' ? 'checked' : ''}
                  />
                  <span>Pickup at Zubby Teck Store (FREE)</span>
                </label>
              </div>

              <div class="checkout-card">
                <h2>Payment Method</h2>
                <label class="radio-option ${state.checkout.paymentMethod === 'pod_owerri' ? 'selected' : ''}">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="pod_owerri"
                    data-action="checkout-payment"
                    ${state.checkout.paymentMethod === 'pod_owerri' ? 'checked' : ''}
                  />
                  <span>Pay on Delivery (Owerri)</span>
                </label>

                <label class="radio-option ${state.checkout.paymentMethod === 'whatsapp' ? 'selected' : ''}">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="whatsapp"
                    data-action="checkout-payment"
                    ${state.checkout.paymentMethod === 'whatsapp' ? 'checked' : ''}
                  />
                  <span>Order via WhatsApp</span>
                </label>
              </div>

              <button type="submit" class="btn btn-orange" style="width: 100%; padding: 15px 24px; font-size: 0.98rem;">
                Place Order · ${formatNaira(total)}
              </button>
            </div>

            <div class="checkout-card" style="position: sticky; top: calc(var(--nav-height) + 20px);">
              <h2>Order Summary</h2>
              <div style="display: flex; flex-direction: column; gap: 12px; padding-bottom: 16px; border-bottom: 1px solid var(--border); margin-bottom: 16px;">
                ${state.cart
                  .map(
                    (item) => `
                  <div style="display: flex; justify-content: space-between; gap: 12px; font-size: 0.88rem;">
                    <div>
                      <div style="font-weight: 600;">${item.name} × ${item.qty}</div>
                      <div style="font-size: 0.76rem; color: var(--text-muted);">
                        ${item.storage !== 'Standard' ? item.storage + ' • ' : ''}${item.color} • ${item.condition}
                      </div>
                    </div>
                    <div style="font-weight: 700; white-space: nowrap;">${formatNaira(item.unitPrice * item.qty)}</div>
                  </div>`
                  )
                  .join('')}
              </div>

              <div style="display: flex; justify-content: space-between; font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 10px;">
                <span>Subtotal</span><span>${formatNaira(subtotal)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 14px;">
                <span>Delivery</span><span>${deliveryFee === 0 ? 'FREE' : formatNaira(deliveryFee)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 1.15rem; font-weight: 900; padding-top: 12px; border-top: 1px solid var(--border);">
                <span>Total</span><span>${formatNaira(total)}</span>
              </div>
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
      <section class="section" style="padding-top: 38px;">
        <div class="container">
          <div style="padding-bottom: 34px; border-bottom: 1px solid var(--border); margin-bottom: 42px;">
            <h1 class="section-title" style="font-size: clamp(2rem, 3.6vw, 2.8rem);">About Zubby Teck</h1>
            <p class="section-subtitle">${STORE.tagline}</p>
          </div>

          <div class="about-story-grid">
            <div>
              <div class="section-eyebrow orange">ABOUT ZUBBY TECK</div>
              <h2 class="section-title" style="margin-bottom: 16px;">Clean Devices. Straightforward Deals. Dependable Support.</h2>
              <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 14px;">
                <strong>Zubby Teck</strong> is a trusted Nigerian gadget and computer store focused on delivering clean, original laptops (Apple MacBooks, HP, Dell, Lenovo, and gaming laptops), factory-unlocked iPhones, Samsung Galaxy flagships, PlayStation consoles, Oraimo &amp; itel audio, and everyday accessories.
              </p>
              <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 18px;">
                We built Zubby Teck so customers can shop with full confidence — whether you prefer Brand New sealed devices or carefully graded UK Used options. Every unit is thoroughly checked before pickup or dispatch, with Pay on Delivery available in Owerri, physical pickup at Zubby Teck Store, and dependable delivery across Nigeria.
              </p>

              <div class="about-stats-row">
                <div><div class="about-stat-num">3,000+</div><div class="about-stat-label">Happy Customers</div></div>
                <div><div class="about-stat-num">100%</div><div class="about-stat-label">Tested Original Units</div></div>
                <div><div class="about-stat-num">4.9★</div><div class="about-stat-label">Buyer Rating</div></div>
              </div>
            </div>

            <div style="background: #f4f5f6; border-radius: var(--radius-lg); padding: 28px; border: 1px solid var(--border);">
              <img src="./assets/macbook-spaceblack.jpg" alt="Zubby Teck Laptops & Devices" style="width: 100%; border-radius: 14px;" />
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 28px;">
            <div>
              <h3 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 16px;">Frequently Asked Questions</h3>
              ${FAQS.map(
                (f, i) => `
                <div class="faq-item ${i === 0 ? 'open' : ''}">
                  <button class="faq-q" data-action="toggle-faq"><span>${f.q}</span><span>+</span></button>
                  <div class="faq-a">${f.a}</div>
                </div>`
              ).join('')}
            </div>

            <div class="checkout-card">
              <h2>Reach Zubby Teck Directly</h2>
              <div class="specs-card" style="margin-top: 0; margin-bottom: 20px;">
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
     Cart Drawer, Wishlist Drawer & Compare Modal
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
      body.innerHTML = `
        <div style="text-align: center; padding: 48px 16px;">
          <p style="font-weight: 700; margin-bottom: 6px;">Your cart is empty</p>
          <p style="font-size: 0.86rem; color: var(--text-secondary); margin-bottom: 18px;">Explore iPhones, Samsung, MacBooks, HP, Dell, PS5, Audio &amp; Accessories.</p>
          <a href="#/shop" class="btn btn-primary btn-sm" data-action="close-overlays">Start Shopping</a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = state.cart
      .map(
        (item) => `
      <div class="cart-row">
        <img src="${item.image}" alt="${item.name}" class="cart-thumb" />
        <div style="flex: 1; min-width: 0;">
          <div style="display: flex; justify-content: space-between; gap: 8px; align-items: flex-start;">
            <strong style="font-size: 0.9rem;">${item.name}</strong>
            <strong style="font-size: 0.88rem; white-space: nowrap;">${formatNaira(item.unitPrice * item.qty)}</strong>
          </div>
          <div style="font-size: 0.78rem; color: var(--text-muted); margin: 3px 0 8px;">
            ${item.storage !== 'Standard' ? item.storage + ' • ' : ''}${item.color} • ${item.condition}
          </div>
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="display: inline-flex; align-items: center; gap: 10px; border: 1px solid var(--border-strong); border-radius: 99px; padding: 2px 10px;">
              <button data-action="cart-dec" data-key="${item.key}" style="font-weight: 700;">−</button>
              <span style="font-size: 0.84rem; font-weight: 700;">${item.qty}</span>
              <button data-action="cart-inc" data-key="${item.key}" style="font-weight: 700;">+</button>
            </div>
            <button data-action="cart-remove" data-key="${item.key}" style="font-size: 0.78rem; color: var(--text-muted); text-decoration: underline;">Remove</button>
          </div>
        </div>
      </div>`
      )
      .join('');

    const subtotal = getCartSubtotal();
    const delivery = STORE.deliveryFee;
    const total = subtotal + delivery;

    footer.innerHTML = `
      <div style="display: flex; justify-content: space-between; font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 8px;">
        <span>Subtotal</span><span>${formatNaira(subtotal)}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 14px;">
        <span>Delivery</span><span>${formatNaira(delivery)}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 1.08rem; font-weight: 900; padding-top: 12px; border-top: 1px solid var(--border); margin-bottom: 18px;">
        <span>Total</span><span>${formatNaira(total)}</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 10px;">
        <a href="#/shop" class="btn btn-outline" style="width: 100%;" data-action="close-overlays">Continue Shopping</a>
        <a href="#/checkout" class="btn btn-orange" style="width: 100%;" data-action="close-overlays">Checkout</a>
      </div>
    `;
  }

  function renderWishlistDrawer() {
    const body = document.getElementById('wishlist-drawer-body');
    if (!body) return;
    if (!state.wishlist.length) {
      body.innerHTML = `<p style="text-align: center; padding: 48px 16px; color: var(--text-secondary);">No saved devices yet. Tap ♥ on any product to save it here.</p>`;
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
              <strong style="font-size: 0.9rem;">${p.name}</strong>
              <div style="font-size: 0.85rem; font-weight: 700; margin: 4px 0 8px;">${formatNaira(p.price)}</div>
              <div style="display: flex; gap: 8px;">
                <a href="#/product/${p.id}" class="btn btn-primary btn-sm" data-action="close-overlays">Select Specs</a>
                <button class="btn btn-outline btn-sm" data-action="toggle-wishlist" data-id="${p.id}">Remove</button>
              </div>
            </div>
          </div>`;
      })
      .join('');
  }

  function openCompareModal() {
    const card = document.getElementById('modal-card');
    if (!card) return;
    const items = state.compareIds.map(getProduct).filter(Boolean);
    if (!items.length) return;

    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="font-size: 1.3rem; font-weight: 800;">Compare Devices</h2>
        <button class="icon-btn" data-action="close-overlays">✕</button>
      </div>
      <div style="display: grid; grid-template-columns: repeat(${items.length}, minmax(200px, 1fr)); gap: 16px; overflow-x: auto;">
        ${items
          .map(
            (p) => `
          <div style="border: 1px solid var(--border); border-radius: 16px; padding: 16px;">
            <img src="${p.image}" alt="${p.name}" style="height: 140px; margin: 0 auto 12px; object-fit: contain;" />
            <h3 style="font-size: 1rem; font-weight: 800; margin-bottom: 4px;">${p.name}</h3>
            <div style="font-size: 1.05rem; font-weight: 800; color: var(--orange); margin-bottom: 10px;">From ${formatNaira(p.price)}</div>
            <div style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 8px;"><strong>Storage:</strong> ${p.storages.join(', ')}</div>
            <div style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 12px;"><strong>Condition:</strong> ${p.conditions.join(' / ')}</div>
            ${Object.entries(p.specs)
              .slice(0, 3)
              .map(([k, v]) => `<div style="font-size: 0.78rem; padding: 5px 0; border-top: 1px solid var(--border);"><strong>${k}:</strong> ${v}</div>`)
              .join('')}
            <a href="#/product/${p.id}" class="btn btn-primary btn-sm" style="width: 100%; margin-top: 14px;" data-action="close-overlays">View Product</a>
          </div>`
          )
          .join('')}
      </div>
    `;
    closeAllOverlays();
    document.getElementById('overlay')?.classList.add('open');
    document.getElementById('modal')?.classList.add('open');
  }

  /* ========================================================================
     SPA Router — Cleanly Resets Stale Department Queries on Page Changes!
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
      // When navigating freshly into Shop (not from a search trigger), keep clean filters unless explicitly preset
      if (route === 'shop' && !state._keepShopFilterOnce) {
        state.filters = defaultFilters();
      }
      state._keepShopFilterOnce = false;
      state.lastRoute = route;
    }

    state.route = route;
    window.ZubbyHero3D.unmount();

    const root = document.getElementById('app-root');
    if (!root) return;

    if (route === 'shop') {
      root.innerHTML = renderShopPage();
    } else if (route === 'iphones') {
      root.innerHTML = renderDepartmentPage('iphones', {
        eyebrow: 'APPLE IPHONES · IPHONE X TO 18 PRO MAX',
        title: 'iPhones',
        desc: 'Authentic Brand New Sealed (with retail box) and clean UK Used iPhones. Tap View on any phone to choose storage, color, and condition.'
      });
    } else if (route === 'smartphones') {
      root.innerHTML = renderDepartmentPage('smartphones', {
        eyebrow: 'SAMSUNG GALAXY LINEUP',
        title: 'Smartphones',
        desc: 'Factory-unlocked Samsung Galaxy S25 Ultra, S24 Ultra, S23 Ultra, Z Flip 6, and Galaxy A55.'
      });
    } else if (route === 'laptops') {
      root.innerHTML = renderDepartmentPage('laptops', {
        eyebrow: 'MACBOOKS · HP · DELL · LENOVO',
        title: 'Mac & Laptops',
        desc: 'Featured MacBooks (2020–2026), HP Spectre & EliteBook, Dell XPS & Latitude, and Lenovo ThinkPad. Browse all HP, Dell & Lenovo models in Shop.'
      });
    } else if (route === 'audio') {
      root.innerHTML = renderDepartmentPage('audio', {
        eyebrow: 'ORAIMO · ITEL · AIRPODS · SONY',
        title: 'Audio',
        desc: 'From affordable itel BudsAce & Oraimo FreePods ANC to Apple AirPods Pro 2 and Sony WH-1000XM5.'
      });
    } else if (route === 'gaming') {
      root.innerHTML = renderDepartmentPage('gaming', {
        eyebrow: 'PLAYSTATION 5 · PS4 PRO · CONTROLLERS · RTX',
        title: 'Gaming',
        desc: 'PlayStation 5 Slim (Brand New with carton & UK Used), PS4 Pro, DualSense controllers, HyperX headsets, and RTX gaming laptops.'
      });
    } else if (route === 'accessories') {
      root.innerHTML = renderDepartmentPage('accessories', {
        eyebrow: 'CHARGERS · POWER BANKS · HUBS · BAGS',
        title: 'Accessories',
        desc: 'Original Apple 20W chargers, Oraimo 20,000mAh power banks, Anker 140W GaN kits, USB-C hubs, and laptop sleeves.'
      });
    } else if (route === 'product' && param) {
      root.innerHTML = renderProductDetailPage(param);
    } else if (route === 'checkout') {
      root.innerHTML = renderCheckoutPage();
    } else if (route === 'about') {
      root.innerHTML = renderAboutPage();
    } else {
      root.innerHTML = renderHomePage();
      const mountEl = document.getElementById('hero-3d-mount');
      if (mountEl) window.ZubbyHero3D.mount(mountEl);
    }

    document.querySelectorAll('.nav-link').forEach((link) => {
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

    if (action === 'hero-scene') {
      window.ZubbyHero3D.setScene(parseInt(el.getAttribute('data-scene'), 10));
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
    } else if (t.matches('[data-action="toggle-compare"]')) {
      toggleCompare(t.getAttribute('data-id'));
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
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      }, 200);
    } else if (t.id === 'dept-search-input') {
      state.deptQuery = t.value;
      clearTimeout(state._deptSearchTimer);
      state._deptSearchTimer = setTimeout(() => {
        const pos = t.selectionStart;
        renderApp(true);
        const fresh = document.getElementById('dept-search-input');
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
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
      document.getElementById('search-overlay-bar')?.classList.remove('open');
      if (state.route === 'shop') {
        renderApp();
      } else {
        window.location.hash = '#/shop';
      }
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
        .map(
          (c) =>
            `• ${c.qty}× ${c.name} (${c.storage !== 'Standard' ? c.storage + ', ' : ''}${c.color}, ${c.condition}) — ${formatNaira(
              c.unitPrice * c.qty
            )}`
        )
        .join('\n');

      const waUrl = `https://wa.me/${STORE.phoneRaw}?text=${encodeURIComponent(
        `Hello ZUBBY TECK! New Order ${ref}\n\n${itemsText}\n\nDelivery: ${deliveryLabel}\nPayment: ${paymentLabel}\nTotal: ${formatNaira(
          total
        )}\n\nCustomer: ${fd.get('fullName')}\nPhone: ${fd.get('phone')}\nAddress: ${fd.get('address')}, ${fd.get('city')}, ${fd.get('state')}`
      )}`;

      state.cart = [];
      saveJSON(CART_KEY, state.cart);
      updateBadges();
      renderCartDrawer();

      if (state.checkout.paymentMethod === 'whatsapp') {
        window.open(waUrl, '_blank', 'noopener');
      }

      const root = document.getElementById('app-root');
      if (root) {
        root.innerHTML = `
          <section class="section">
            <div class="container" style="max-width: 600px; text-align: center; padding: 48px 20px;">
              <div style="width: 64px; height: 64px; margin: 0 auto 18px; border-radius: 50%; background: rgba(22,163,74,0.14); color: var(--emerald); display: flex; align-items: center; justify-content: center; font-size: 1.8rem; font-weight: 900;">✓</div>
              <h1 class="section-title" style="margin-bottom: 10px;">Order Confirmed · ${ref}</h1>
              <p style="color: var(--text-secondary); margin-bottom: 22px;">
                Thank you, <strong>${fd.get('fullName')}</strong>! Your Zubby Teck order (<strong>${paymentLabel}</strong> · <strong>${deliveryLabel}</strong>) totaling <strong>${formatNaira(
          total
        )}</strong> has been received.
              </p>
              <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-orange">Send Order on WhatsApp</a>
                <a href="#/shop" class="btn btn-outline">Continue Shopping</a>
              </div>
            </div>
          </section>
        `;
      }
    }
  });

  // Navbar Triggers
  document.getElementById('toggle-search-btn')?.addEventListener('click', () => {
    const bar = document.getElementById('search-overlay-bar');
    bar?.classList.toggle('open');
    if (bar?.classList.contains('open')) document.getElementById('global-search-input')?.focus();
  });
  document.getElementById('open-cart-btn')?.addEventListener('click', () => {
    renderCartDrawer();
    openOverlayDrawer('cart-drawer');
  });
  document.getElementById('close-cart-btn')?.addEventListener('click', closeAllOverlays);
  document.getElementById('open-wishlist-btn')?.addEventListener('click', () => {
    renderWishlistDrawer();
    openOverlayDrawer('wishlist-drawer');
  });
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
  document.getElementById('open-compare-btn')?.addEventListener('click', openCompareModal);
  document.getElementById('clear-compare-btn')?.addEventListener('click', () => {
    state.compareIds = [];
    updateCompareBar();
    renderApp(true);
  });

  window.addEventListener('hashchange', () => renderApp(false));

  updateBadges();
  renderCartDrawer();
  renderWishlistDrawer();
  renderApp(false);
})();
