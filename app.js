/**
 * ZUBBY TECK — Full SPA Storefront Controller
 * Handles Routing (Home, Laptops, Phones, Audio, Accessories, Deals, Support),
 * 3D Hero Mounting, Live Search, Cart, Wishlist, Product Modal, and Nigerian WhatsApp/Direct Checkout.
 */

(function initZubbyApp() {
  const PRODUCTS = window.ZUBBY_PRODUCTS || [];
  const STORE = window.ZUBBY_STORE;
  const REVIEWS = window.ZUBBY_REVIEWS || [];
  const FAQS = window.ZUBBY_FAQS || [];
  const formatNaira = window.formatNaira;

  const CART_KEY = 'zubby_teck_cart_v1';
  const WISHLIST_KEY = 'zubby_teck_wishlist_v1';

  const appState = {
    route: 'home',
    homeFilter: 'All Products',
    brandFilter: 'All',
    sortBy: 'featured',
    cart: loadJSON(CART_KEY, []),
    wishlist: loadJSON(WISHLIST_KEY, []),
    dealInterval: null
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

  /* ========================================================================
     Toast Notifications
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // Subtle confirmation when auto-theme switches upon returning to the site
  window.addEventListener('zubby:themechange', (ev) => {
    if (ev.detail && ev.detail.announce) {
      const label = ev.detail.theme === 'dark' ? 'Stealth Dark Mode Activated' : 'Crisp Light Mode Activated';
      showToast(`ZUBBY TECK · ${label}`);
    }
  });

  /* ========================================================================
     Cart & Wishlist Helpers
     ======================================================================== */
  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function addToCart(productId, openDrawer = false) {
    const product = getProduct(productId);
    if (!product) return;
    const existing = appState.cart.find((c) => c.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      appState.cart.push({ id: productId, qty: 1 });
    }
    saveJSON(CART_KEY, appState.cart);
    updateBadges();
    renderCartDrawer();
    showToast(`Added ${product.name} to cart`);
    if (openDrawer) openOverlayDrawer('cart-drawer');
  }

  function updateCartQty(productId, delta) {
    const idx = appState.cart.findIndex((c) => c.id === productId);
    if (idx === -1) return;
    appState.cart[idx].qty += delta;
    if (appState.cart[idx].qty <= 0) {
      appState.cart.splice(idx, 1);
    }
    saveJSON(CART_KEY, appState.cart);
    updateBadges();
    renderCartDrawer();
  }

  function toggleWishlist(productId) {
    const idx = appState.wishlist.indexOf(productId);
    const product = getProduct(productId);
    if (idx === -1) {
      appState.wishlist.push(productId);
      if (product) showToast(`Saved ${product.name} to wishlist`);
    } else {
      appState.wishlist.splice(idx, 1);
      if (product) showToast(`Removed ${product.name} from wishlist`);
    }
    saveJSON(WISHLIST_KEY, appState.wishlist);
    updateBadges();
    renderWishlistDrawer();
    document.querySelectorAll(`.wishlist-toggle[data-id="${productId}"]`).forEach((btn) => {
      btn.classList.toggle('active', appState.wishlist.includes(productId));
      btn.innerHTML = heartSVG(appState.wishlist.includes(productId));
    });
  }

  function getCartTotal() {
    return appState.cart.reduce((sum, item) => {
      const p = getProduct(item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  }

  function updateBadges() {
    const totalQty = appState.cart.reduce((sum, i) => sum + i.qty, 0);
    const cartBadge = document.getElementById('cart-badge');
    const wishBadge = document.getElementById('wishlist-badge');
    if (cartBadge) {
      cartBadge.textContent = totalQty;
      cartBadge.classList.toggle('hidden', totalQty === 0);
    }
    if (wishBadge) {
      wishBadge.textContent = appState.wishlist.length;
      wishBadge.classList.toggle('hidden', appState.wishlist.length === 0);
    }
  }

  function heartSVG(filled) {
    return filled
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
  }

  /* ========================================================================
     Product Card Component
     ======================================================================== */
  function renderProductCard(p) {
    const isWished = appState.wishlist.includes(p.id);
    const stars = '★★★★★';
    return `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-media" data-action="view-product" data-id="${p.id}">
          <button
            class="wishlist-toggle ${isWished ? 'active' : ''}"
            data-action="toggle-wishlist"
            data-id="${p.id}"
            aria-label="Save ${p.name}"
          >
            ${heartSVG(isWished)}
          </button>
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="product-body">
          <div class="product-top-row">
            <h3 class="product-name" data-action="view-product" data-id="${p.id}">${p.name}</h3>
            <span class="product-stars" title="${p.rating} out of 5 (${p.reviews} reviews)">${stars}</span>
          </div>
          <p class="product-subtitle">${p.subtitle}</p>
          <span class="product-meta-tag">✓ ${p.condition}</span>
          <div class="product-footer">
            <div class="price-block">
              <span class="price-current">${formatNaira(p.price)}</span>
              ${p.originalPrice ? `<span class="price-old">${formatNaira(p.originalPrice)}</span>` : ''}
            </div>
            <button class="add-cart-btn" data-action="add-cart" data-id="${p.id}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <circle cx="8" cy="21" r="1"></circle>
                <circle cx="19" cy="21" r="1"></circle>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
              </svg>
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* ========================================================================
     Page Renderers (Home + 6 Dedicated Navigation Pages)
     ======================================================================== */

  function renderHomePage() {
    const categories = [
      'All Products',
      'Pro Laptops',
      'Apple MacBook',
      'Dell & HP',
      'Gaming',
      'Flagship Phones',
      'Foldables',
      'Audio',
      'Accessories'
    ];

    const filtered = PRODUCTS.filter((p) => {
      if (appState.homeFilter === 'All Products') return p.featured;
      return p.tags.includes(appState.homeFilter);
    });

    const brands = [
      { name: 'Apple', sub: 'MacBook & iPhone', route: '#/laptops?brand=Apple' },
      { name: 'Dell', sub: 'XPS & Latitude', route: '#/laptops?brand=Dell' },
      { name: 'HP', sub: 'Spectre & EliteBook', route: '#/laptops?brand=HP' },
      { name: 'Lenovo', sub: 'ThinkPad X1 Series', route: '#/laptops?brand=Lenovo' },
      { name: 'ASUS', sub: 'ROG Gaming Beasts', route: '#/laptops?brand=ASUS' },
      { name: 'Samsung', sub: 'S25 Ultra & Foldables', route: '#/phones?brand=Samsung' }
    ];

    return `
      <!-- FULL-WIDTH INTERACTIVE 3D HARDWARE SHOWCASE (Covers Exact Hero Zone Edge-to-Edge) -->
      <section class="hero-3d-section" aria-label="Zubby Teck 3D Hardware Showcase">
        <div class="hero-3d-canvas-wrap" id="hero-3d-mount"></div>
        <div class="hero-3d-vignette"></div>

        <div class="hero-top-bar">
          <div class="container hero-top-bar-inner">
            <div class="hero-live-pill">
              <span class="live-dot"></span>
              <span>ZUBBY TECK · 3D LIVE SHOWROOM</span>
            </div>
            <div class="hero-interact-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path>
                <path d="M21 3v5h-5"></path>
              </svg>
              Drag to spin 360°
            </div>
          </div>
        </div>

        <div class="hero-hud">
          <div class="container hero-hud-inner">
            <div class="hero-ad-card">
              <div class="hero-ad-eyebrow" id="hero-ad-eyebrow">3D SHOWCASE · LAPTOP SPECIALISTS</div>
              <h1 class="hero-ad-title" id="hero-ad-title">MacBook, Dell XPS &amp; HP Pro.</h1>
              <p class="hero-ad-desc" id="hero-ad-desc">
                Watch it open. Inspect every millimeter. 100% serial-verified laptops delivered across Nigeria.
              </p>
              <div class="hero-ad-footer">
                <a href="#/laptops" class="btn btn-primary" id="hero-cta-btn">Shop Laptops</a>
                <a href="#/phones" class="btn btn-outline">Explore Phones</a>
                <span class="hero-price-chip" id="hero-price-chip">From ₦640,000</span>
              </div>
            </div>

            <div class="hero-controls">
              <div class="hero-scene-tabs" role="tablist" aria-label="3D Showcase Scenes">
                ${window.ZubbyHero3D.SCENES.map(
                  (s, i) => `
                  <button
                    class="hero-scene-btn ${i === 0 ? 'active' : ''}"
                    data-action="hero-scene"
                    data-scene="${i}"
                  >${s.label}</button>`
                ).join('')}
              </div>
              <div class="hero-progress-track">
                <div class="hero-progress-fill" id="hero-progress-fill"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Category Filter Pills Bar -->
      <section class="category-bar">
        <div class="container">
          <div class="category-pills">
            ${categories
              .map(
                (cat) => `
              <button
                class="cat-pill ${appState.homeFilter === cat ? 'active' : ''}"
                data-action="home-filter"
                data-cat="${cat}"
              >${cat}</button>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Featured Innovations Grid -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Featured Innovations</h2>
              <p class="section-subtitle">
                ${appState.homeFilter === 'All Products'
                  ? 'Handpicked laptops & flagship smartphones — verified, serial-checked & priced transparently in Naira.'
                  : `Showing verified ${appState.homeFilter} ready for immediate dispatch.`}
              </p>
            </div>
            <div style="display: flex; gap: 10px;">
              <a href="#/laptops" class="btn btn-outline btn-sm">All Laptops →</a>
              <a href="#/phones" class="btn btn-outline btn-sm">All Phones →</a>
            </div>
          </div>

          <div class="product-grid" id="home-product-grid">
            ${filtered.map(renderProductCard).join('')}
          </div>
        </div>
      </section>

      <!-- Shop by Top Laptop & Phone Brands -->
      <section class="section section-alt">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Shop Trusted Brands</h2>
              <p class="section-subtitle">From MacBook Pro &amp; Dell XPS workstations to HP EliteBook &amp; iPhone 16 Pro Max.</p>
            </div>
          </div>
          <div class="brand-strip">
            ${brands
              .map(
                (b) => `
              <a href="${b.route}" class="brand-chip">
                <div class="brand-chip-name">${b.name}</div>
                <div class="brand-chip-sub">${b.sub}</div>
              </a>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Legitimacy & Quality Guarantee Banner -->
      <section class="section">
        <div class="container">
          <div class="legit-banner">
            <div>
              <div class="legit-badge">✓ 100% LEGIT &amp; VERIFIED NIGERIA</div>
              <h2>Zero Stories. Zero Clones. Pure Verified Tech From Zubby Teck.</h2>
              <p>
                Buying a laptop or flagship phone in Nigeria shouldn't feel like a gamble. At Zubby Teck, every device passes our 40-point engineer check, ships with live video inspection before payment if requested, and comes with a real stamped warranty receipt.
              </p>
              <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                <a href="#/support" class="btn btn-outline" style="background: var(--bg); color: var(--text);">Read Our Guarantee</a>
                <a
                  href="https://wa.me/${STORE.phoneRaw}?text=Hello%20Zubby%20Teck%2C%20I%20want%20to%20request%20a%20live%20video%20inspection%20of%20a%20device."
                  target="_blank"
                  rel="noopener"
                  class="btn btn-whatsapp"
                >
                  Book Live Video Inspection
                </a>
              </div>
            </div>
            <div class="legit-stats">
              <div class="legit-stat-box">
                <div class="legit-stat-num">40-Pt</div>
                <div class="legit-stat-label">Hardware &amp; Battery Diagnostics on Every Laptop</div>
              </div>
              <div class="legit-stat-box">
                <div class="legit-stat-num">36 States</div>
                <div class="legit-stat-label">Same-Day Lagos &amp; Insured Nationwide Delivery</div>
              </div>
              <div class="legit-stat-box">
                <div class="legit-stat-num">12 Mos</div>
                <div class="legit-stat-label">Zubby Verified Care &amp; Official Warranty</div>
              </div>
              <div class="legit-stat-box">
                <div class="legit-stat-num">4.9★</div>
                <div class="legit-stat-label">Rated by Developers, Creators &amp; Executives</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Why Buy From Zubby Teck Pillars -->
      <section class="section section-alt">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Why Thousands Choose Zubby Teck</h2>
              <p class="section-subtitle">Built on honesty, speed, and unbeatable laptop &amp; phone quality.</p>
            </div>
          </div>
          <div class="trust-grid">
            <div class="trust-card">
              <div class="trust-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
              </div>
              <h3 class="trust-title">Verified Original Serials</h3>
              <p class="trust-desc">Every MacBook, Dell, HP, Lenovo &amp; iPhone is serial/IMEI checked live so you know it is 100% genuine and untouched.</p>
            </div>
            <div class="trust-card">
              <div class="trust-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
              </div>
              <h3 class="trust-title">Fast Nationwide Delivery</h3>
              <p class="trust-desc">Same-day dispatch in Lagos (Pay-on-Delivery available) and insured 24–48hr air delivery to Abuja, Port Harcourt &amp; nationwide.</p>
            </div>
            <div class="trust-card">
              <div class="trust-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
              </div>
              <h3 class="trust-title">Laptop Specialists First</h3>
              <p class="trust-desc">Need a laptop for coding, video editing, architecture, gaming, or school? Our specialists match your exact budget &amp; workflow.</p>
            </div>
            <div class="trust-card">
              <div class="trust-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <h3 class="trust-title">Direct Human Support</h3>
              <p class="trust-desc">Call or WhatsApp our Lagos store directly anytime. Real physical address, real engineers, real after-sales support.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Verified Nigerian Buyer Reviews -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">What Our Buyers Say</h2>
              <p class="section-subtitle">Real customers across Lagos, Abuja, and Port Harcourt.</p>
            </div>
          </div>
          <div class="reviews-grid">
            ${REVIEWS.map(
              (r) => `
              <div class="review-card">
                <div style="color: #f59e0b; font-size: 0.9rem;">★★★★★</div>
                <p class="review-text">“${r.text}”</p>
                <div class="review-product-tag">Verified Buyer · ${r.product}</div>
                <div>
                  <div class="review-author">${r.name}</div>
                  <div class="review-role">${r.role}</div>
                </div>
              </div>`
            ).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderCategoryPage(category, config) {
    let items = PRODUCTS.filter((p) => (category === 'deals' ? p.deal : p.category === category));

    const availableBrands = ['All', ...Array.from(new Set(items.map((i) => i.brand)))];
    if (appState.brandFilter !== 'All' && availableBrands.includes(appState.brandFilter)) {
      items = items.filter((p) => p.brand === appState.brandFilter);
    }

    if (appState.sortBy === 'price-asc') {
      items = [...items].sort((a, b) => a.price - b.price);
    } else if (appState.sortBy === 'price-desc') {
      items = [...items].sort((a, b) => b.price - a.price);
    } else if (appState.sortBy === 'rating') {
      items = [...items].sort((a, b) => b.rating - a.rating);
    }

    return `
      <section class="page-hero">
        <div class="container">
          <div class="page-hero-top">
            <div>
              <div class="page-eyebrow">${config.eyebrow}</div>
              <h1 class="page-title">${config.title}</h1>
              <p class="page-desc">${config.desc}</p>
            </div>
            ${
              category === 'deals'
                ? `
              <div class="deals-countdown-box">
                <span style="font-size: 0.78rem; font-weight: 700; color: var(--accent-amber);">FLASH DROPS END IN</span>
                <div class="countdown-unit"><div class="countdown-num" id="cd-hrs">08</div><div class="countdown-label">Hrs</div></div>
                <span>:</span>
                <div class="countdown-unit"><div class="countdown-num" id="cd-min">42</div><div class="countdown-label">Min</div></div>
                <span>:</span>
                <div class="countdown-unit"><div class="countdown-num" id="cd-sec">19</div><div class="countdown-label">Sec</div></div>
              </div>`
                : `
              <a
                href="https://wa.me/${STORE.phoneRaw}?text=Hello%20Zubby%20Teck%2C%20please%20recommend%20the%20best%20${encodeURIComponent(config.title)}%20for%20my%20budget."
                target="_blank"
                rel="noopener"
                class="btn btn-whatsapp"
              >
                Ask a Specialist on WhatsApp
              </a>`
            }
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="filter-toolbar">
            <div class="category-pills">
              ${availableBrands
                .map(
                  (brand) => `
                <button
                  class="cat-pill ${appState.brandFilter === brand ? 'active' : ''}"
                  data-action="brand-filter"
                  data-brand="${brand}"
                >${brand === 'All' ? `All ${config.shortName}` : brand}</button>`
                )
                .join('')}
            </div>
            <select class="sort-select" id="sort-select" aria-label="Sort products">
              <option value="featured" ${appState.sortBy === 'featured' ? 'selected' : ''}>Sort: Featured</option>
              <option value="price-asc" ${appState.sortBy === 'price-asc' ? 'selected' : ''}>Price: Low to High (₦)</option>
              <option value="price-desc" ${appState.sortBy === 'price-desc' ? 'selected' : ''}>Price: High to Low (₦)</option>
              <option value="rating" ${appState.sortBy === 'rating' ? 'selected' : ''}>Highest Rated</option>
            </select>
          </div>

          ${
            items.length
              ? `<div class="product-grid">${items.map(renderProductCard).join('')}</div>`
              : `<div class="empty-state"><h3>No matching devices found</h3><p>Try selecting another brand filter or message us on WhatsApp for custom stock requests.</p></div>`
          }
        </div>
      </section>
    `;
  }

  function renderSupportPage() {
    return `
      <section class="page-hero">
        <div class="container">
          <div class="page-eyebrow">ABOUT ZUBBY TECK · TRUST &amp; SUPPORT</div>
          <h1 class="page-title">Built on Authenticity. Backed by Real Engineers.</h1>
          <p class="page-desc">
            Whether you are upgrading to a MacBook Pro, equipping your office with Dell &amp; HP laptops, or picking up a factory-unlocked iPhone 16 Pro Max — Zubby Teck guarantees transparent quality from Lagos to every state in Nigeria.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="support-grid">
            <div>
              <div class="card-panel" style="margin-bottom: 24px;">
                <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 18px;">
                  <img src="./assets/zubby-logo.jpg" alt="Zubby Teck Logo" style="width: 64px; height: 64px; border-radius: 14px; border: 1px solid var(--border); object-fit: cover;" />
                  <div>
                    <h2 style="font-size: 1.35rem; font-weight: 800;">Why Zubby Teck Is 100% Legit</h2>
                    <p style="font-size: 0.86rem; color: var(--accent-emerald); font-weight: 600;">✓ Physical Store · ✓ Stamped Warranty · ✓ Live Video Verification</p>
                  </div>
                </div>
                <p style="font-size: 0.92rem; color: var(--text-secondary); margin-bottom: 14px;">
                  Zubby Teck specializes primarily in high-performance laptops — Apple MacBooks, Dell XPS &amp; Latitude, HP Spectre &amp; EliteBook, Lenovo ThinkPad, and ASUS ROG gaming rigs — alongside a curated stock of factory-unlocked flagship smartphones, audio, and surge-protected GaN accessories.
                </p>
                <div class="specs-table" style="margin-bottom: 0;">
                  <div class="spec-row"><span class="spec-key">Physical Showroom</span><span class="spec-val">${STORE.location}</span></div>
                  <div class="spec-row"><span class="spec-key">Direct Phone / WhatsApp</span><span class="spec-val">${STORE.phoneDisplay}</span></div>
                  <div class="spec-row"><span class="spec-key">Lagos Delivery</span><span class="spec-val">Same-Day (2–5 hrs)</span></div>
                  <div class="spec-row"><span class="spec-key">Abuja / PH / Nationwide</span><span class="spec-val">24–48 hrs Insured Dispatch</span></div>
                  <div class="spec-row"><span class="spec-key">Hardware Warranty</span><span class="spec-val">6 to 12 Months Stamped Receipt</span></div>
                </div>
              </div>

              <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 14px;">Frequently Asked Questions</h3>
              <div class="faq-list">
                ${FAQS.map(
                  (f, idx) => `
                  <div class="faq-item ${idx === 0 ? 'open' : ''}">
                    <button class="faq-q" data-action="toggle-faq">
                      <span>${f.q}</span>
                      <span>+</span>
                    </button>
                    <div class="faq-a">${f.a}</div>
                  </div>`
                ).join('')}
              </div>
            </div>

            <div class="card-panel">
              <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 6px;">Message Zubby Teck Directly</h2>
              <p style="font-size: 0.87rem; color: var(--text-secondary); margin-bottom: 20px;">
                Looking for a specific laptop spec, bulk office quote, or trade-in? Send your request below or jump straight to WhatsApp.
              </p>
              <form id="support-form">
                <div class="form-group">
                  <label class="form-label" for="sup-name">Your Name</label>
                  <input id="sup-name" class="form-input" type="text" required placeholder="e.g. Emeka Nwosu" />
                </div>
                <div class="form-group">
                  <label class="form-label" for="sup-phone">Phone / WhatsApp Number</label>
                  <input id="sup-phone" class="form-input" type="tel" required placeholder="e.g. 0803 123 4567" />
                </div>
                <div class="form-group">
                  <label class="form-label" for="sup-topic">What do you need?</label>
                  <select id="sup-topic" class="form-select">
                    <option>Buy a Laptop (MacBook / Dell / HP / Lenovo / Gaming)</option>
                    <option>Buy a Flagship Phone (iPhone / Samsung)</option>
                    <option>Book a Live Video Inspection</option>
                    <option>Warranty or Technical Support</option>
                    <option>Corporate / Bulk Order Quote</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="sup-msg">Message &amp; Budget (₦)</label>
                  <textarea id="sup-msg" class="form-textarea" rows="4" required placeholder="Tell us the laptop or phone model, RAM/storage, or budget in Naira..."></textarea>
                </div>
                <div style="display: flex; flex-direction: column; gap: 10px;">
                  <button type="submit" class="btn btn-primary" style="width: 100%;">Send Support Request</button>
                  <a
                    href="https://wa.me/${STORE.phoneRaw}?text=Hello%20Zubby%20Teck%20Support%2C%20I%20need%20help%20choosing%20a%20device."
                    target="_blank"
                    rel="noopener"
                    class="btn btn-whatsapp"
                    style="width: 100%;"
                  >
                    Instant WhatsApp Chat · ${STORE.phoneDisplay}
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     SPA Router
     ======================================================================== */
  function parseHash() {
    const raw = (window.location.hash || '#/').replace(/^#\/?/, '');
    const [pathPart, queryPart] = raw.split('?');
    const route = pathPart || 'home';
    const params = new URLSearchParams(queryPart || '');
    return { route, params };
  }

  function renderApp() {
    const { route, params } = parseHash();
    appState.route = route;

    if (params.get('brand')) {
      appState.brandFilter = params.get('brand');
    } else if (!['laptops', 'phones', 'audio', 'accessories', 'deals'].includes(route)) {
      appState.brandFilter = 'All';
    }

    // Cleanup previous page timers & 3D scene
    if (appState.dealInterval) {
      clearInterval(appState.dealInterval);
      appState.dealInterval = null;
    }
    window.ZubbyHero3D.unmount();

    const root = document.getElementById('app-root');
    if (!root) return;

    if (route === 'laptops') {
      root.innerHTML = renderCategoryPage('laptops', {
        eyebrow: 'ZUBBY TECK · CORE SPECIALTY',
        title: 'Pro & Business Laptops',
        shortName: 'Laptops',
        desc: 'Our flagship department — verified Apple MacBooks, Dell XPS & Latitude, HP Spectre & EliteBook, Lenovo ThinkPad, and RTX Gaming laptops tested across 40 diagnostic points.'
      });
    } else if (route === 'phones') {
      root.innerHTML = renderCategoryPage('phones', {
        eyebrow: 'FACTORY UNLOCKED · 5G READY',
        title: 'Flagship Smartphones',
        shortName: 'Phones',
        desc: '100% genuine, carrier-free iPhones and Samsung Galaxy flagships with verified clean IMEI, untouched original parts, and instant Nigerian 5G support.'
      });
    } else if (route === 'audio') {
      root.innerHTML = renderCategoryPage('audio', {
        eyebrow: 'STUDIO SOUND & ANC',
        title: 'Audio & Wireless Gear',
        shortName: 'Audio',
        desc: 'Authentic active noise-cancelling headphones and AirPods Pro built for clear calls, deep focus, and studio-grade music.'
      });
    } else if (route === 'accessories') {
      root.innerHTML = renderCategoryPage('accessories', {
        eyebrow: 'POWER, HUBS & PROTECTION',
        title: 'Laptop & Phone Accessories',
        shortName: 'Accessories',
        desc: 'Surge-protected 140W GaN fast chargers, USB-C multiport hubs, and magnetic backup power banks designed to keep you productive all day.'
      });
    } else if (route === 'deals') {
      root.innerHTML = renderCategoryPage('deals', {
        eyebrow: 'LIMITED NAIRA PRICE DROPS',
        title: 'Hot Deals & Bundles',
        shortName: 'Deals',
        desc: 'Save up to ₦230,000 on handpicked laptops, smartphones, and power kits. All deals include full Zubby Teck hardware warranty.'
      });
      startDealsCountdown();
    } else if (route === 'support') {
      root.innerHTML = renderSupportPage();
    } else {
      root.innerHTML = renderHomePage();
      const mountEl = document.getElementById('hero-3d-mount');
      if (mountEl) window.ZubbyHero3D.mount(mountEl);
    }

    // Highlight active nav links
    document.querySelectorAll('.nav-link').forEach((link) => {
      const target = link.getAttribute('data-route');
      link.classList.toggle('active', target === route);
    });

    // Close mobile menu on navigation
    document.getElementById('mobile-nav')?.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function startDealsCountdown() {
    let remaining = 8 * 3600 + 42 * 60 + 19;
    appState.dealInterval = setInterval(() => {
      remaining = Math.max(0, remaining - 1);
      const h = String(Math.floor(remaining / 3600)).padStart(2, '0');
      const m = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
      const s = String(remaining % 60).padStart(2, '0');
      const hEl = document.getElementById('cd-hrs');
      const mEl = document.getElementById('cd-min');
      const sEl = document.getElementById('cd-sec');
      if (hEl) hEl.textContent = h;
      if (mEl) mEl.textContent = m;
      if (sEl) sEl.textContent = s;
    }, 1000);
  }

  /* ========================================================================
     Drawers (Cart & Wishlist) & Modals (Product Details & Checkout)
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
    const countEl = document.getElementById('cart-drawer-count');
    if (!body || !footer) return;

    const totalItems = appState.cart.reduce((s, i) => s + i.qty, 0);
    if (countEl) countEl.textContent = totalItems;

    if (!appState.cart.length) {
      body.innerHTML = `
        <div class="empty-state">
          <p style="font-size: 1rem; font-weight: 700; color: var(--text); margin-bottom: 6px;">Your cart is empty</p>
          <p style="font-size: 0.86rem; margin-bottom: 18px;">Explore verified laptops, flagship phones, and fast chargers.</p>
          <a href="#/laptops" class="btn btn-primary btn-sm" id="empty-cart-shop-btn">Browse Laptops</a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = appState.cart
      .map((item) => {
        const p = getProduct(item.id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" class="cart-item-img" />
            <div class="cart-item-info">
              <div style="font-size: 0.88rem; font-weight: 700; margin-bottom: 2px;">${p.name}</div>
              <div style="font-size: 0.78rem; color: var(--text-secondary);">${formatNaira(p.price)}</div>
              <div class="qty-row">
                <div class="qty-control">
                  <button class="qty-btn" data-action="cart-dec" data-id="${p.id}">−</button>
                  <span class="qty-val">${item.qty}</span>
                  <button class="qty-btn" data-action="cart-inc" data-id="${p.id}">+</button>
                </div>
                <strong style="font-size: 0.86rem;">${formatNaira(p.price * item.qty)}</strong>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const subtotal = getCartTotal();
    footer.innerHTML = `
      <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.86rem; color: var(--text-secondary);">
        <span>Lagos Express Delivery</span>
        <span style="color: var(--accent-emerald); font-weight: 600;">FREE</span>
      </div>
      <div style="display: flex; justify-content: space-between; margin-bottom: 16px; font-size: 1.08rem; font-weight: 800;">
        <span>Total</span>
        <span>${formatNaira(subtotal)}</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 9px;">
        <button class="btn btn-primary" style="width: 100%;" data-action="open-checkout">Proceed to Checkout</button>
        <button class="btn btn-whatsapp" style="width: 100%;" data-action="whatsapp-cart">Order Directly via WhatsApp</button>
      </div>
    `;
  }

  function renderWishlistDrawer() {
    const body = document.getElementById('wishlist-drawer-body');
    const countEl = document.getElementById('wishlist-drawer-count');
    if (!body) return;
    if (countEl) countEl.textContent = appState.wishlist.length;

    if (!appState.wishlist.length) {
      body.innerHTML = `
        <div class="empty-state">
          <p style="font-size: 1rem; font-weight: 700; color: var(--text); margin-bottom: 6px;">No saved devices yet</p>
          <p style="font-size: 0.86rem;">Tap the heart icon on any laptop or phone to save it here.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = appState.wishlist
      .map((id) => {
        const p = getProduct(id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" class="cart-item-img" />
            <div class="cart-item-info">
              <div style="font-size: 0.88rem; font-weight: 700;">${p.name}</div>
              <div style="font-size: 0.82rem; font-weight: 700; margin: 4px 0 8px;">${formatNaira(p.price)}</div>
              <div style="display: flex; gap: 8px;">
                <button class="btn btn-primary btn-sm" data-action="add-cart" data-id="${p.id}">Add to Cart</button>
                <button class="btn btn-outline btn-sm" data-action="toggle-wishlist" data-id="${p.id}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function openProductModal(productId) {
    const p = getProduct(productId);
    if (!p) return;
    const modalCard = document.getElementById('modal-card');
    if (!modalCard) return;

    const waMsg = encodeURIComponent(
      `Hello Zubby Teck! I want to order the ${p.name} (${formatNaira(p.price)}). Is it ready for delivery?`
    );

    modalCard.innerHTML = `
      <button class="modal-close" data-action="close-modal" aria-label="Close">✕</button>
      <div class="product-modal-grid">
        <div class="product-modal-media">
          <img src="${p.image}" alt="${p.name}" />
        </div>
        <div class="product-modal-content">
          <div style="font-size: 0.74rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--accent-blue); margin-bottom: 6px;">
            ${p.brand} · ${p.condition}
          </div>
          <h2 style="font-size: 1.55rem; font-weight: 800; line-height: 1.15; margin-bottom: 8px;">${p.name}</h2>
          <div style="display: flex; align-items: baseline; gap: 10px; margin-bottom: 12px;">
            <span style="font-size: 1.45rem; font-weight: 800;">${formatNaira(p.price)}</span>
            ${p.originalPrice ? `<span class="price-old" style="font-size: 0.92rem;">${formatNaira(p.originalPrice)}</span>` : ''}
          </div>
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 12px;">${p.description}</p>
          <div style="font-size: 0.8rem; color: var(--accent-emerald); font-weight: 600; margin-bottom: 6px;">
            ✓ ${p.warranty} · Same-Day Lagos &amp; Nationwide Delivery
          </div>

          <div class="specs-table">
            ${Object.entries(p.specs)
              .map(([k, v]) => `<div class="spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>`)
              .join('')}
          </div>

          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button class="btn btn-primary" style="flex: 1;" data-action="add-cart-and-open" data-id="${p.id}">Add to Cart</button>
            <a href="https://wa.me/${STORE.phoneRaw}?text=${waMsg}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="flex: 1;">
              Buy via WhatsApp
            </a>
          </div>
        </div>
      </div>
    `;

    closeAllOverlays();
    document.getElementById('overlay')?.classList.add('open');
    document.getElementById('modal')?.classList.add('open');
  }

  function openCheckoutModal() {
    const modalCard = document.getElementById('modal-card');
    if (!modalCard) return;
    const subtotal = getCartTotal();

    modalCard.innerHTML = `
      <button class="modal-close" data-action="close-modal" aria-label="Close">✕</button>
      <div style="padding: 32px;">
        <div class="page-eyebrow">ZUBBY TECK · SECURE NIGERIA CHECKOUT</div>
        <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 6px;">Complete Your Order</h2>
        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 20px;">
          Order Total: <strong style="color: var(--text);">${formatNaira(subtotal)}</strong> · Free Lagos Express / Insured Nationwide Dispatch
        </p>

        <form id="checkout-form">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px;">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input name="fullName" class="form-input" required placeholder="e.g. Chinedu Okafor" />
            </div>
            <div class="form-group">
              <label class="form-label">Phone / WhatsApp Number</label>
              <input name="phone" class="form-input" type="tel" required placeholder="e.g. 0812 345 6789" />
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px;">
            <div class="form-group">
              <label class="form-label">Delivery State</label>
              <select name="state" class="form-select">
                <option>Lagos (Same-Day Delivery)</option>
                <option>Abuja FCT (24–48hrs)</option>
                <option>Rivers / Port Harcourt (24–48hrs)</option>
                <option>Enugu (24–48hrs)</option>
                <option>Oyo / Ibadan (24–48hrs)</option>
                <option>Kano (24–48hrs)</option>
                <option>Other Nigerian State (Nationwide)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Payment Preference</label>
              <select name="payment" class="form-select">
                <option>Instant Bank Transfer (Verified Account)</option>
                <option>Pay on Delivery (Lagos Zones)</option>
                <option>Live Video Inspection Before Transfer</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Delivery Address</label>
            <input name="address" class="form-input" required placeholder="Street address, estate, or landmark" />
          </div>

          <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 18px;">
            <button type="submit" class="btn btn-primary" style="flex: 1;">Confirm Order</button>
            <button type="button" class="btn btn-whatsapp" style="flex: 1;" data-action="whatsapp-cart">Send Order to WhatsApp</button>
          </div>
        </form>
      </div>
    `;

    closeAllOverlays();
    document.getElementById('overlay')?.classList.add('open');
    document.getElementById('modal')?.classList.add('open');
  }

  function buildWhatsAppCartURL(extraDetails = '') {
    const lines = appState.cart.map((c) => {
      const p = getProduct(c.id);
      return p ? `• ${c.qty}× ${p.name} — ${formatNaira(p.price * c.qty)}` : '';
    });
    const text = `Hello ZUBBY TECK! I'd like to place an order:\n\n${lines.join('\n')}\n\nTotal: ${formatNaira(
      getCartTotal()
    )}${extraDetails ? `\n\n${extraDetails}` : ''}`;
    return `https://wa.me/${STORE.phoneRaw}?text=${encodeURIComponent(text)}`;
  }

  /* ========================================================================
     Live Instant Search
     ======================================================================== */
  function setupSearch() {
    const desktopInput = document.getElementById('desktop-search-input');
    const dropdown = document.getElementById('search-dropdown');
    const mobileInput = document.getElementById('mobile-search-input');

    function handleQuery(q) {
      const term = q.trim().toLowerCase();
      if (!dropdown) return;
      if (!term) {
        dropdown.classList.remove('open');
        dropdown.innerHTML = '';
        return;
      }
      const hits = PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.brand.toLowerCase().includes(term) ||
          p.subtitle.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term)
      ).slice(0, 6);

      if (!hits.length) {
        dropdown.innerHTML = `<div style="padding: 14px; font-size: 0.85rem; color: var(--text-secondary);">No devices matched “${q}”. Ask us on WhatsApp!</div>`;
      } else {
        dropdown.innerHTML = hits
          .map(
            (p) => `
          <button class="search-result-item" data-action="view-product" data-id="${p.id}">
            <img src="${p.image}" alt="${p.name}" class="search-result-thumb" />
            <div class="search-result-info">
              <div class="search-result-name">${p.name}</div>
              <div class="search-result-price">${formatNaira(p.price)} · ${p.brand}</div>
            </div>
          </button>`
          )
          .join('');
      }
      dropdown.classList.add('open');
    }

    desktopInput?.addEventListener('input', (e) => handleQuery(e.target.value));
    desktopInput?.addEventListener('focus', (e) => {
      if (e.target.value.trim()) handleQuery(e.target.value);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#desktop-search-wrap')) {
        dropdown?.classList.remove('open');
      }
    });

    mobileInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const term = e.target.value.trim().toLowerCase();
        if (!term) return;
        const firstHit = PRODUCTS.find(
          (p) =>
            p.name.toLowerCase().includes(term) ||
            p.brand.toLowerCase().includes(term) ||
            p.subtitle.toLowerCase().includes(term)
        );
        document.getElementById('mobile-nav')?.classList.remove('open');
        if (firstHit) {
          openProductModal(firstHit.id);
        } else {
          showToast(`No exact match for "${e.target.value}" — try browsing Laptops`);
        }
      }
    });
  }

  /* ========================================================================
     Global Delegated Event Handlers
     ======================================================================== */
  document.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;

    const action = actionEl.getAttribute('data-action');
    const id = actionEl.getAttribute('data-id');

    if (action === 'hero-scene') {
      const idx = parseInt(actionEl.getAttribute('data-scene'), 10);
      window.ZubbyHero3D.setScene(idx);
    } else if (action === 'home-filter') {
      appState.homeFilter = actionEl.getAttribute('data-cat');
      document.querySelectorAll('.cat-pill[data-action="home-filter"]').forEach((p) => {
        p.classList.toggle('active', p.getAttribute('data-cat') === appState.homeFilter);
      });
      const grid = document.getElementById('home-product-grid');
      if (grid) {
        const filtered = PRODUCTS.filter((p) =>
          appState.homeFilter === 'All Products' ? p.featured : p.tags.includes(appState.homeFilter)
        );
        grid.innerHTML = filtered.map(renderProductCard).join('');
      }
    } else if (action === 'brand-filter') {
      appState.brandFilter = actionEl.getAttribute('data-brand');
      renderApp();
    } else if (action === 'add-cart') {
      e.stopPropagation();
      addToCart(id, false);
    } else if (action === 'add-cart-and-open') {
      addToCart(id, true);
    } else if (action === 'toggle-wishlist') {
      e.stopPropagation();
      toggleWishlist(id);
    } else if (action === 'view-product') {
      document.getElementById('search-dropdown')?.classList.remove('open');
      openProductModal(id);
    } else if (action === 'cart-inc') {
      updateCartQty(id, 1);
    } else if (action === 'cart-dec') {
      updateCartQty(id, -1);
    } else if (action === 'open-checkout') {
      openCheckoutModal();
    } else if (action === 'whatsapp-cart') {
      window.open(buildWhatsAppCartURL(), '_blank', 'noopener');
    } else if (action === 'close-modal') {
      closeAllOverlays();
    } else if (action === 'toggle-faq') {
      actionEl.closest('.faq-item')?.classList.toggle('open');
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'sort-select') {
      appState.sortBy = e.target.value;
      renderApp();
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target && e.target.id === 'support-form') {
      e.preventDefault();
      showToast('Request received! Our Zubby Teck specialist will reach out shortly.');
      e.target.reset();
    } else if (e.target && e.target.id === 'checkout-form') {
      e.preventDefault();
      const fd = new FormData(e.target);
      const ref = 'ZT-' + Math.floor(100000 + Math.random() * 900000);
      const summary = `Order Ref: ${ref}\nCustomer: ${fd.get('fullName')} (${fd.get('phone')})\nLocation: ${fd.get('state')} — ${fd.get('address')}\nPayment: ${fd.get('payment')}`;
      const waLink = buildWhatsAppCartURL(summary);

      appState.cart = [];
      saveJSON(CART_KEY, appState.cart);
      updateBadges();
      renderCartDrawer();

      const modalCard = document.getElementById('modal-card');
      if (modalCard) {
        modalCard.innerHTML = `
          <button class="modal-close" data-action="close-modal" aria-label="Close">✕</button>
          <div style="padding: 38px 30px; text-align: center;">
            <div style="width: 58px; height: 58px; margin: 0 auto 16px; border-radius: 50%; background: rgba(16,185,129,0.16); color: #10b981; display: flex; align-items: center; justify-content: center; font-size: 1.7rem; font-weight: 800;">✓</div>
            <h2 style="font-size: 1.55rem; font-weight: 800; margin-bottom: 8px;">Order Confirmed · ${ref}</h2>
            <p style="font-size: 0.92rem; color: var(--text-secondary); max-width: 460px; margin: 0 auto 22px;">
              Thank you, <strong>${fd.get('fullName')}</strong>! Your Zubby Teck hardware order has been logged. Tap below to fast-track dispatch or request a live video inspection on WhatsApp.
            </p>
            <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
              <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-whatsapp">Confirm Dispatch on WhatsApp</a>
              <button class="btn btn-outline" data-action="close-modal">Continue Shopping</button>
            </div>
          </div>
        `;
      }
    }
  });

  // Navbar Drawer & Menu Triggers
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
  document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'empty-cart-shop-btn') closeAllOverlays();
  });

  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('mobile-nav')?.classList.toggle('open');
  });

  window.addEventListener('hashchange', renderApp);

  // Boot App
  setupSearch();
  updateBadges();
  renderCartDrawer();
  renderWishlistDrawer();
  renderApp();
})();
