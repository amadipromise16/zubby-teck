/**
 * ZUBBY TECK — Fresh Compact Responsive Storefront Engine
 * Smooth Hero Slider · Category Strip · Bidirectional CSS Marquees · Direct Add-to-Cart · WhatsApp & Pay-on-Delivery Checkout
 */

(function () {
  'use strict';

  const STORE = window.ZUBBY_STORE;
  const PRODUCTS = window.ZUBBY_PRODUCTS || [];
  const CATEGORIES = window.ZUBBY_CATEGORIES || [];
  const HERO_SLIDES = window.ZUBBY_HERO_SLIDES || [];

  const CART_KEY = 'zubby_teck_cart_v5';
  const WISH_KEY = 'zubby_teck_wish_v5';

  const DEPT_META = {
    iphones: { title: 'iPhones', desc: 'Authentic Brand New & clean Grade-A UK Used iPhones from XS Max to 18 Pro Max.' },
    laptops: { title: 'MacBooks & Laptops', desc: 'Apple MacBook Pro/Air, HP EliteBook & Spectre, Dell XPS & Latitude, Lenovo ThinkPad & RTX Gaming.' },
    ipads: { title: 'Apple iPads', desc: 'Ultra Retina OLED iPad Pro M4 and fast iPad Air M3 for study, design & productivity.' },
    smartphones: { title: 'Android Smartphones', desc: 'Samsung Galaxy S25 Ultra, Z Flip 6, S23 Ultra, Galaxy A55 5G & Xiaomi Redmi Note 14 Pro.' },
    gaming: { title: 'PlayStation & Gaming', desc: 'PlayStation 5 Slim 1TB, PS4 Pro & authentic Sony DualSense wireless controllers.' },
    audio: { title: 'AirPods & Audio', desc: 'Authentic Apple AirPods Pro, Studio ANC wireless headphones, Oraimo FreePods & itel earbuds.' },
    accessories: { title: 'Chargers & Laptop Hubs', desc: '65W GaN multi-port fast chargers, MagSafe wireless power banks & 7-in-1 aluminum USB-C hubs.' },
    'hot-deals': { title: 'Hot Deals', desc: 'Top Naira price drops across flagship phones, laptops, consoles & accessories today.' }
  };

  /* -------------------- STATE -------------------- */
  let state = {
    cart: loadJSON(CART_KEY, []),
    wishlist: loadJSON(WISH_KEY, []),
    homeTab: 'all',
    homePage: 1,
    deptSort: 'featured',
    shopFilters: {
      q: '',
      categories: [],
      brands: [],
      storages: [],
      conditions: [],
      maxPrice: 2600000,
      sort: 'featured',
      mobileOpen: false
    },
    pdpSelection: {},
    checkout: {
      delivery: 'pickup',
      payment: 'cod'
    }
  };

  let heroTimer = null;

  /* -------------------- UTILITIES -------------------- */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function formatNaira(amount) {
    const num = Math.round(Number(amount) || 0);
    return '₦' + num.toLocaleString('en-NG');
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function waUrl(message) {
    return 'https://wa.me/' + STORE.whatsappRaw + '?text=' + encodeURIComponent(message);
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function showToast(msg) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = 'zt-toast';
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  function bumpCartBadge() {
    const btn = document.getElementById('open-cart-btn');
    if (!btn) return;
    btn.classList.remove('bump');
    void btn.offsetWidth;
    btn.classList.add('bump');
  }

  /* -------------------- CART & WISHLIST ACTIONS -------------------- */
  function updateHeaderBadges() {
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const cartCountEl = document.getElementById('cart-count');
    const wishCountEl = document.getElementById('wishlist-count');
    if (cartCountEl) cartCountEl.textContent = String(totalQty);
    if (wishCountEl) wishCountEl.textContent = String(state.wishlist.length);
  }

  function addToCart(productId, opts = {}) {
    const product = getProductById(productId);
    if (!product) return;

    const storage = opts.storage || product.defaultStorage || (product.storages && product.storages[0]) || 'Standard';
    const condition = opts.condition || product.defaultCondition || (product.conditions && product.conditions[0]) || 'Brand New';
    const color = opts.color || (product.colors && product.colors[0]) || 'Standard';
    const pricing = window.getVariantPricing(product, storage, condition);
    const visual = window.getColorVisual(product, color);

    const key = [product.id, storage, condition, color].join('__');
    const existing = state.cart.find((item) => item.key === key);

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        id: product.id,
        name: product.name,
        storage,
        condition,
        color,
        price: pricing.price,
        image: visual.img,
        qty: 1
      });
    }

    saveJSON(CART_KEY, state.cart);
    updateHeaderBadges();
    bumpCartBadge();
    renderCartDrawer();
    showToast(`Added ${product.name} to cart`);
  }

  function updateCartQty(key, delta) {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveJSON(CART_KEY, state.cart);
    updateHeaderBadges();
    renderCartDrawer();
    if (getCurrentRoute().path === '/checkout') renderRoute();
  }

  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;
    const exists = state.wishlist.includes(productId);
    if (exists) {
      state.wishlist = state.wishlist.filter((id) => id !== productId);
      showToast(`Removed ${product.name} from saved`);
    } else {
      state.wishlist.push(productId);
      showToast(`Saved ${product.name}`);
    }
    saveJSON(WISH_KEY, state.wishlist);
    updateHeaderBadges();
    renderWishlistDrawer();
    // Refresh visible heart buttons in DOM without full re-render
    document.querySelectorAll(`[data-wish-id="${productId}"]`).forEach((btn) => {
      btn.classList.toggle('saved', !exists);
      btn.setAttribute('aria-pressed', String(!exists));
    });
  }

  /* -------------------- DRAWERS -------------------- */
  function openDrawer(type) {
    const backdrop = document.getElementById('drawer-backdrop');
    const cartD = document.getElementById('cart-drawer');
    const wishD = document.getElementById('wishlist-drawer');
    if (backdrop) backdrop.hidden = false;
    if (type === 'cart') {
      renderCartDrawer();
      if (wishD) { wishD.classList.remove('open'); wishD.setAttribute('aria-hidden', 'true'); }
      if (cartD) { cartD.classList.add('open'); cartD.setAttribute('aria-hidden', 'false'); }
    } else {
      renderWishlistDrawer();
      if (cartD) { cartD.classList.remove('open'); cartD.setAttribute('aria-hidden', 'true'); }
      if (wishD) { wishD.classList.add('open'); wishD.setAttribute('aria-hidden', 'false'); }
    }
  }

  function closeDrawers() {
    const backdrop = document.getElementById('drawer-backdrop');
    const cartD = document.getElementById('cart-drawer');
    const wishD = document.getElementById('wishlist-drawer');
    if (backdrop) backdrop.hidden = true;
    if (cartD) { cartD.classList.remove('open'); cartD.setAttribute('aria-hidden', 'true'); }
    if (wishD) { wishD.classList.remove('open'); wishD.setAttribute('aria-hidden', 'true'); }
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function buildWhatsAppCartMessage(extra = '') {
    const lines = ['Hello ZUBBY TECK, I would like to order:'];
    state.cart.forEach((item, i) => {
      lines.push(`${i + 1}. ${item.name} (${item.storage} | ${item.condition} | ${item.color}) x${item.qty} - ${formatNaira(item.price * item.qty)}`);
    });
    lines.push(`Subtotal: ${formatNaira(getCartSubtotal())}`);
    if (extra) lines.push(extra);
    return lines.join('\n');
  }

  function renderCartDrawer() {
    const body = document.getElementById('cart-drawer-body');
    const foot = document.getElementById('cart-drawer-foot');
    const countEl = document.getElementById('drawer-cart-count');
    if (!body || !foot) return;

    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    if (countEl) countEl.textContent = `(${totalQty})`;

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="zt-empty-box">
          <p style="font-weight:700;color:var(--text);margin-bottom:6px;">Your cart is empty</p>
          <p style="font-size:13px;margin-bottom:14px;">Tap Add to Cart on any iPhone, laptop, iPad, PS5 or accessory.</p>
          <a href="#/shop" class="zt-btn-primary" id="empty-shop-link">Browse Store</a>
        </div>
      `;
      foot.innerHTML = '';
      const link = document.getElementById('empty-shop-link');
      if (link) link.addEventListener('click', closeDrawers);
      return;
    }

    body.innerHTML = state.cart
      .map(
        (item) => `
      <div class="zt-cart-item">
        <div class="zt-cart-thumb">
          <img src="${esc(item.image)}" alt="${esc(item.name)}" />
        </div>
        <div class="zt-cart-info">
          <div class="zt-cart-title">${esc(item.name)}</div>
          <div class="zt-cart-meta">${esc(item.storage)} &bull; ${esc(item.condition)} &bull; ${esc(item.color)}</div>
          <div class="zt-cart-row">
            <strong style="font-size:13.5px;">${formatNaira(item.price * item.qty)}</strong>
            <div class="zt-qty-ctrl">
              <button type="button" data-qty-key="${esc(item.key)}" data-qty-delta="-1" aria-label="Decrease quantity">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-key="${esc(item.key)}" data-qty-delta="1" aria-label="Increase quantity">+</button>
            </div>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    const subtotal = getCartSubtotal();
    foot.innerHTML = `
      <div class="zt-summary-row" style="border:none;padding:0 0 10px;">
        <span style="font-weight:700;">Subtotal</span>
        <strong style="font-size:17px;">${formatNaira(subtotal)}</strong>
      </div>
      <div style="display:grid;gap:8px;">
        <a href="#/checkout" class="zt-btn-primary" id="drawer-checkout-btn">Proceed to Checkout</a>
        <a href="${waUrl(buildWhatsAppCartMessage())}" target="_blank" rel="noopener" class="zt-btn-wa">Order via WhatsApp (09013007188)</a>
      </div>
    `;

    body.querySelectorAll('[data-qty-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateCartQty(btn.getAttribute('data-qty-key'), parseInt(btn.getAttribute('data-qty-delta'), 10));
      });
    });

    const chkBtn = document.getElementById('drawer-checkout-btn');
    if (chkBtn) chkBtn.addEventListener('click', closeDrawers);
  }

  function renderWishlistDrawer() {
    const body = document.getElementById('wishlist-drawer-body');
    const countEl = document.getElementById('drawer-wish-count');
    if (!body) return;
    if (countEl) countEl.textContent = `(${state.wishlist.length})`;

    const items = state.wishlist.map(getProductById).filter(Boolean);
    if (items.length === 0) {
      body.innerHTML = `
        <div class="zt-empty-box">
          <p style="font-weight:700;color:var(--text);margin-bottom:6px;">No saved items yet</p>
          <p style="font-size:13px;">Tap the heart icon on any device to keep it handy for later.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = items
      .map(
        (p) => `
      <div class="zt-cart-item">
        <a href="#/product/${esc(p.id)}" class="zt-cart-thumb" data-close-drawer>
          <img src="${esc(p.image)}" alt="${esc(p.name)}" />
        </a>
        <div class="zt-cart-info">
          <a href="#/product/${esc(p.id)}" class="zt-cart-title" data-close-drawer>${esc(p.name)}</a>
          <div class="zt-cart-meta">${esc(p.subtitle)}</div>
          <div class="zt-cart-row">
            <strong style="font-size:13.5px;">${formatNaira(p.price)}</strong>
            <div style="display:flex;gap:6px;">
              <button type="button" class="zt-atc-btn" style="padding:5px 9px;width:auto;" data-add-cart="${esc(p.id)}">Add to Cart</button>
              <button type="button" class="zt-link-btn" style="color:var(--danger);" data-remove-wish="${esc(p.id)}">Remove</button>
            </div>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    body.querySelectorAll('[data-close-drawer]').forEach((a) => a.addEventListener('click', closeDrawers));
    body.querySelectorAll('[data-add-cart]').forEach((b) =>
      b.addEventListener('click', () => addToCart(b.getAttribute('data-add-cart')))
    );
    body.querySelectorAll('[data-remove-wish]').forEach((b) =>
      b.addEventListener('click', () => toggleWishlist(b.getAttribute('data-remove-wish')))
    );
  }

  /* -------------------- CARD BUILDERS -------------------- */
  function renderMarqueeCard(p) {
    return `
      <article class="zt-mcard">
        <a href="#/product/${esc(p.id)}" class="zt-mcard-media">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />
        </a>
        <div class="zt-mcard-body">
          <a href="#/product/${esc(p.id)}">
            <h3 class="zt-mcard-name">${esc(p.name)}</h3>
          </a>
          <div class="zt-mcard-meta">${esc(p.subtitle)}</div>
          <div class="zt-mcard-price"><span>From</span> ${formatNaira(p.price)}</div>
          <div class="zt-card-atc">
            <button type="button" class="zt-atc-btn" data-add-cart="${esc(p.id)}">Add to Cart</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderGridCard(p) {
    const saved = state.wishlist.includes(p.id);
    const tagClass =
      p.badgeType === 'hot' ? 'zt-tag-hot' : p.badgeType === 'blue' ? 'zt-tag-blue' : 'zt-tag-dark';

    return `
      <article class="zt-pcard">
        ${p.badge ? `<span class="zt-tag ${tagClass}">${esc(p.badge)}</span>` : ''}
        <button
          type="button"
          class="zt-wish-btn ${saved ? 'saved' : ''}"
          data-wish-id="${esc(p.id)}"
          aria-label="Save ${esc(p.name)}"
          aria-pressed="${saved}"
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
          </svg>
        </button>

        <a href="#/product/${esc(p.id)}" class="zt-pcard-media">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />
        </a>

        <div class="zt-pcard-body">
          <a href="#/product/${esc(p.id)}">
            <h3 class="zt-pcard-name">${esc(p.name)}</h3>
          </a>
          <div class="zt-pcard-sub">${esc(p.subtitle)}</div>
          <div class="zt-pcard-prices">
            <span class="zt-pcard-price">${formatNaira(p.price)}</span>
            ${p.originalPrice ? `<span class="zt-pcard-old">${formatNaira(p.originalPrice)}</span>` : ''}
          </div>
          <div class="zt-card-atc">
            <button type="button" class="zt-atc-btn" data-add-cart="${esc(p.id)}">Add to Cart</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderMarqueeSection(title, subtitle, viewAllRoute, items, direction) {
    if (!items.length) return '';
    // Duplicate list once cleanly inside marquee track for seamless infinite CSS glide
    const trackMarkup = items.map(renderMarqueeCard).join('') + items.map(renderMarqueeCard).join('');
    const dirClass = direction === 'right' ? 'dir-right' : 'dir-left';
    return `
      <section class="zt-marquee-section">
        <div class="zt-container">
          <div class="zt-strip-head">
            <div>
              <h2 class="zt-strip-title">${esc(title)}</h2>
              <p class="zt-strip-sub">${esc(subtitle)}</p>
            </div>
            <a href="${esc(viewAllRoute)}" class="zt-strip-link">View All &rarr;</a>
          </div>
        </div>
        <div class="zt-marquee-viewport" data-marquee>
          <div class="zt-marquee-track ${dirClass}">
            ${trackMarkup}
          </div>
        </div>
      </section>
    `;
  }

  /* -------------------- PAGE 1: HOMEPAGE -------------------- */
  function renderHome(root) {
    const iphones = PRODUCTS.filter((p) => p.category === 'iphones');
    const androids = PRODUCTS.filter((p) => p.category === 'smartphones');
    const laptopsAndIpads = PRODUCTS.filter((p) => p.category === 'laptops' || p.category === 'ipads');
    const gamingAudioAcc = PRODUCTS.filter(
      (p) => p.category === 'gaming' || p.category === 'audio' || p.category === 'accessories'
    );

    // Filter for Featured Paginated Grid
    const tabPool =
      state.homeTab === 'all'
        ? PRODUCTS
        : state.homeTab === 'hot-deals'
          ? PRODUCTS.filter((p) => p.hotDeal)
          : PRODUCTS.filter((p) => p.category === state.homeTab);

    const perPage = 10;
    const totalPages = Math.max(1, Math.ceil(tabPool.length / perPage));
    if (state.homePage > totalPages) state.homePage = 1;
    const startIdx = (state.homePage - 1) * perPage;
    const pageItems = tabPool.slice(startIdx, startIdx + perPage);

    const homeTabs = [
      { id: 'all', label: 'All Tech' },
      { id: 'iphones', label: 'iPhones' },
      { id: 'laptops', label: 'Laptops' },
      { id: 'ipads', label: 'iPads' },
      { id: 'smartphones', label: 'Android' },
      { id: 'gaming', label: 'PS5 Gaming' },
      { id: 'audio', label: 'Audio' },
      { id: 'accessories', label: 'Chargers & Hubs' }
    ];

    root.innerHTML = `
      <!-- 1. Compact Clickable Hero Slider -->
      <section class="zt-hero-section">
        <div class="zt-container">
          <div class="zt-hero-slider" id="zt-hero-slider">
            <div class="zt-hero-track" id="zt-hero-track">
              ${HERO_SLIDES.map(
                (s) => `
                <a href="${esc(s.route)}" class="zt-hero-slide ${esc(s.themeClass)}">
                  <div class="zt-slide-copy">
                    <span class="zt-slide-tag">${esc(s.tag)}</span>
                    <h2 class="zt-slide-title">${esc(s.title)}</h2>
                    <p class="zt-slide-sub">${esc(s.subtitle)}</p>
                    <div class="zt-slide-foot">
                      <span class="zt-slide-cta">${esc(s.cta)} &rarr;</span>
                      <span class="zt-slide-price">${esc(s.priceNote)}</span>
                    </div>
                  </div>
                  <div class="zt-slide-visual">
                    <div class="zt-slide-img-card">
                      <img src="${esc(s.image)}" alt="${esc(s.imageAlt)}" />
                    </div>
                    ${
                      s.secondaryImage
                        ? `<div class="zt-slide-img-card secondary"><img src="${esc(s.secondaryImage)}" alt="${esc(s.secondaryAlt)}" /></div>`
                        : ''
                    }
                  </div>
                </a>
              `
              ).join('')}
            </div>

            <button type="button" class="zt-hero-arrow zt-hero-prev" id="zt-hero-prev" aria-label="Previous slide">&#8249;</button>
            <button type="button" class="zt-hero-arrow zt-hero-next" id="zt-hero-next" aria-label="Next slide">&#8250;</button>

            <div class="zt-hero-dots" id="zt-hero-dots">
              ${HERO_SLIDES.map(
                (_, i) =>
                  `<button type="button" class="zt-hero-dot ${i === 0 ? 'active' : ''}" data-slide-idx="${i}" aria-label="Go to slide ${i + 1}"></button>`
              ).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Main Categories Strip Immediately Below Hero -->
      <section class="zt-catstrip-wrap" aria-label="Shop by Category">
        <div class="zt-container">
          <div class="zt-catstrip-box">
            <button type="button" class="zt-catstrip-btn zt-catstrip-prev" id="zt-cat-prev" aria-label="Scroll categories left">&#8249;</button>
            <div class="zt-catstrip-track" id="zt-cat-track">
              ${CATEGORIES.map(
                (cat) => `
                <a href="${esc(cat.route)}" class="zt-cat-tile">
                  <div class="zt-cat-thumb">
                    <img src="${esc(cat.image)}" alt="${esc(cat.label)}" />
                  </div>
                  <span class="zt-cat-label">${esc(cat.shortLabel)}</span>
                </a>
              `
              ).join('')}
            </div>
            <button type="button" class="zt-catstrip-btn zt-catstrip-next" id="zt-cat-next" aria-label="Scroll categories right">&#8250;</button>
          </div>
        </div>
      </section>

      <!-- 3. Continuous Auto-Moving Bidirectional Marquee Strips -->
      ${renderMarqueeSection('Featured iPhones', 'Brand New Sealed & Grade-A UK Used • Tap to pick storage & condition', '#/iphones', iphones, 'left')}
      ${renderMarqueeSection('Featured Androids', 'Samsung Galaxy Flagships & Xiaomi 5G Smartphones', '#/smartphones', androids, 'right')}
      ${renderMarqueeSection('MacBooks, Laptops & iPads', 'Apple M4/M3, HP EliteBook, Dell Latitude, ThinkPad & iPad Pro', '#/laptops', laptopsAndIpads, 'left')}
      ${renderMarqueeSection('PS5 Gaming, AirPods & Chargers', 'PlayStation 5 Slim, DualSense, AirPods Pro, Oraimo & Fast Chargers', '#/gaming', gamingAudioAcc, 'right')}

      <!-- 4. Featured Products Responsive Paginated Grid -->
      <section class="zt-grid-section" id="featured-catalog">
        <div class="zt-container">
          <div class="zt-grid-head">
            <div>
              <h2 class="zt-strip-title">Featured Products</h2>
              <p class="zt-strip-sub">Showing ${pageItems.length} of ${tabPool.length} verified devices &bull; Direct Add to Cart</p>
            </div>
            <div class="zt-filter-pills" role="tablist" aria-label="Filter featured products">
              ${homeTabs
                .map(
                  (t) =>
                    `<button type="button" class="zt-pill ${state.homeTab === t.id ? 'active' : ''}" data-home-tab="${t.id}">${esc(t.label)}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="zt-product-grid">
            ${pageItems.map(renderGridCard).join('')}
          </div>

          ${
            totalPages > 1
              ? `
            <nav class="zt-pager" aria-label="Product pages">
              <button type="button" class="zt-page-btn" data-home-page="${state.homePage - 1}" ${state.homePage <= 1 ? 'disabled' : ''}>Prev</button>
              ${Array.from({ length: totalPages }, (_, i) => i + 1)
                .map(
                  (num) =>
                    `<button type="button" class="zt-page-btn ${num === state.homePage ? 'active' : ''}" data-home-page="${num}">${num}</button>`
                )
                .join('')}
              <button type="button" class="zt-page-btn" data-home-page="${state.homePage + 1}" ${state.homePage >= totalPages ? 'disabled' : ''}>Next</button>
            </nav>
          `
              : ''
          }

          <!-- Trust Highlights -->
          <div class="zt-trust-strip">
            <div class="zt-trust-card">
              <div class="zt-trust-icon">✓</div>
              <div>
                <h5>100% Authentic Devices</h5>
                <p>Checked battery, Face ID &amp; original parts</p>
              </div>
            </div>
            <div class="zt-trust-card">
              <div class="zt-trust-icon">₦</div>
              <div>
                <h5>Pay on Delivery (Owerri)</h5>
                <p>Inspect your gadget before paying</p>
              </div>
            </div>
            <div class="zt-trust-card">
              <div class="zt-trust-icon">📍</div>
              <div>
                <h5>Free Store Pickup</h5>
                <p>Zubby Teck Store, Owerri</p>
              </div>
            </div>
            <div class="zt-trust-card">
              <div class="zt-trust-icon">💬</div>
              <div>
                <h5>Instant WhatsApp Support</h5>
                <p>Direct replies on 09013007188</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    initHeroSlider();
    initCategoryStrip();
    initMarqueeTouchPause(root);
    bindCardInteractions(root);

    root.querySelectorAll('[data-home-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.homeTab = btn.getAttribute('data-home-tab');
        state.homePage = 1;
        renderHome(root);
        const gridEl = document.getElementById('featured-catalog');
        if (gridEl) gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    root.querySelectorAll('[data-home-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = parseInt(btn.getAttribute('data-home-page'), 10);
        if (!Number.isNaN(p)) {
          state.homePage = p;
          renderHome(root);
          const gridEl = document.getElementById('featured-catalog');
          if (gridEl) gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function initHeroSlider() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
    const slider = document.getElementById('zt-hero-slider');
    const track = document.getElementById('zt-hero-track');
    const dots = document.querySelectorAll('#zt-hero-dots .zt-hero-dot');
    const prevBtn = document.getElementById('zt-hero-prev');
    const nextBtn = document.getElementById('zt-hero-next');
    if (!slider || !track) return;

    const total = HERO_SLIDES.length;
    let index = 0;

    function go(i) {
      index = (i + total) % total;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, idx) => d.classList.toggle('active', idx === index));
    }

    function restart() {
      if (heroTimer) clearInterval(heroTimer);
      heroTimer = setInterval(() => go(index + 1), 4600);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { go(index - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { go(index + 1); restart(); });
    dots.forEach((d) => {
      d.addEventListener('click', () => {
        go(parseInt(d.getAttribute('data-slide-idx'), 10));
        restart();
      });
    });

    // Touch swipe support on mobile
    let startX = 0;
    let startY = 0;
    slider.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches || !e.touches[0]) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      },
      { passive: true }
    );
    slider.addEventListener(
      'touchend',
      (e) => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
          go(dx < 0 ? index + 1 : index - 1);
          restart();
        }
      },
      { passive: true }
    );

    go(0);
    restart();
  }

  function initCategoryStrip() {
    const track = document.getElementById('zt-cat-track');
    const prev = document.getElementById('zt-cat-prev');
    const next = document.getElementById('zt-cat-next');
    if (!track || !prev || !next) return;

    function updateArrows() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      prev.style.opacity = track.scrollLeft > 4 ? '1' : '0.35';
      next.style.opacity = track.scrollLeft < maxScroll - 4 ? '1' : '0.35';
    }

    prev.addEventListener('click', () => {
      track.scrollBy({ left: -Math.max(180, track.clientWidth * 0.65), behavior: 'smooth' });
    });
    next.addEventListener('click', () => {
      track.scrollBy({ left: Math.max(180, track.clientWidth * 0.65), behavior: 'smooth' });
    });

    track.addEventListener('scroll', updateArrows, { passive: true });
    setTimeout(updateArrows, 100);
  }

  function initMarqueeTouchPause(container) {
    container.querySelectorAll('[data-marquee]').forEach((vp) => {
      let resumeTimer = null;
      vp.addEventListener(
        'touchstart',
        () => {
          if (resumeTimer) clearTimeout(resumeTimer);
          vp.classList.add('is-paused');
        },
        { passive: true }
      );
      vp.addEventListener(
        'touchend',
        () => {
          resumeTimer = setTimeout(() => vp.classList.remove('is-paused'), 1400);
        },
        { passive: true }
      );
    });
  }

  /* -------------------- PAGE 2: DEPARTMENT PAGES (NO SIDEBAR) -------------------- */
  function sortProducts(list, sortKey) {
    const arr = [...list];
    if (sortKey === 'price-asc') arr.sort((a, b) => a.price - b.price);
    else if (sortKey === 'price-desc') arr.sort((a, b) => b.price - a.price);
    else if (sortKey === 'name') arr.sort((a, b) => a.name.localeCompare(b.name));
    return arr;
  }

  function renderDepartment(root, deptKey) {
    const meta = DEPT_META[deptKey] || { title: 'Catalog', desc: 'Authentic devices at ZUBBY TECK.' };
    const raw = deptKey === 'hot-deals' ? PRODUCTS.filter((p) => p.hotDeal) : PRODUCTS.filter((p) => p.category === deptKey);
    const items = sortProducts(raw, state.deptSort);

    root.innerHTML = `
      <div class="zt-container">
        <div class="zt-dept-banner">
          <div>
            <div class="zt-breadcrumb"><a href="#/">Home</a> / <strong>${esc(meta.title)}</strong></div>
            <h1>${esc(meta.title)}</h1>
            <p>${esc(meta.desc)} (${items.length} products)</p>
          </div>
          <select class="zt-sort-select" id="dept-sort-select" aria-label="Sort products">
            <option value="featured" ${state.deptSort === 'featured' ? 'selected' : ''}>Sort: Featured</option>
            <option value="price-asc" ${state.deptSort === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
            <option value="price-desc" ${state.deptSort === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
            <option value="name" ${state.deptSort === 'name' ? 'selected' : ''}>Name: A to Z</option>
          </select>
        </div>

        <div class="zt-product-grid">
          ${items.map(renderGridCard).join('')}
        </div>
      </div>
    `;

    bindCardInteractions(root);
    const sortEl = document.getElementById('dept-sort-select');
    if (sortEl) {
      sortEl.addEventListener('change', () => {
        state.deptSort = sortEl.value;
        renderDepartment(root, deptKey);
      });
    }
  }

  /* -------------------- PAGE 3: SHOP ALL (LEFT FILTER SIDEBAR ONLY HERE) -------------------- */
  function renderShop(root, queryStr) {
    if (typeof queryStr === 'string') {
      state.shopFilters.q = queryStr;
    }

    const f = state.shopFilters;
    const brands = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
    const storageOpts = ['64GB', '128GB', '256GB', '512GB', '1TB'];
    const condOpts = ['Brand New', 'UK Used'];
    const catOpts = [
      { id: 'iphones', label: 'iPhones' },
      { id: 'laptops', label: 'MacBooks & Laptops' },
      { id: 'ipads', label: 'iPads' },
      { id: 'smartphones', label: 'Android Smartphones' },
      { id: 'gaming', label: 'PlayStation & Gaming' },
      { id: 'audio', label: 'AirPods & Audio' },
      { id: 'accessories', label: 'Chargers & Hubs' }
    ];

    const filtered = sortProducts(
      PRODUCTS.filter((p) => {
        if (f.q) {
          const needle = f.q.toLowerCase();
          const hay = `${p.name} ${p.brand} ${p.category} ${p.subtitle} ${p.description}`.toLowerCase();
          if (!hay.includes(needle)) return false;
        }
        if (f.categories.length && !f.categories.includes(p.category)) return false;
        if (f.brands.length && !f.brands.includes(p.brand)) return false;
        if (f.storages.length && !(p.storages || []).some((s) => f.storages.includes(s))) return false;
        if (f.conditions.length && !(p.conditions || []).some((c) => f.conditions.includes(c))) return false;
        if (p.price > f.maxPrice) return false;
        return true;
      }),
      f.sort
    );

    root.innerHTML = `
      <div class="zt-container">
        <div class="zt-dept-banner">
          <div>
            <div class="zt-breadcrumb"><a href="#/">Home</a> / <strong>Shop All</strong></div>
            <h1>${f.q ? `Search: "${esc(f.q)}"` : 'Shop All ZUBBY TECK'}</h1>
            <p>Showing ${filtered.length} of ${PRODUCTS.length} authentic devices</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button type="button" class="zt-mobile-filter-btn" id="toggle-mobile-filters">
              ☰ Filters
            </button>
            <select class="zt-sort-select" id="shop-sort-select" aria-label="Sort products">
              <option value="featured" ${f.sort === 'featured' ? 'selected' : ''}>Sort: Featured</option>
              <option value="price-asc" ${f.sort === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
              <option value="price-desc" ${f.sort === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
              <option value="name" ${f.sort === 'name' ? 'selected' : ''}>Name: A to Z</option>
            </select>
          </div>
        </div>

        <div class="zt-shop-layout">
          <aside class="zt-filter-sidebar ${f.mobileOpen ? 'mobile-open' : ''}" id="shop-sidebar" aria-label="Product Filters">
            <div class="zt-filter-head">
              <h3>Filters</h3>
              <button type="button" class="zt-link-btn" id="clear-filters-btn">Clear All</button>
            </div>

            <div class="zt-filter-group">
              <h4>Category</h4>
              ${catOpts
                .map(
                  (c) => `
                <label class="zt-check-label">
                  <input type="checkbox" data-filter-type="categories" value="${c.id}" ${f.categories.includes(c.id) ? 'checked' : ''} />
                  <span>${esc(c.label)}</span>
                </label>
              `
                )
                .join('')}
            </div>

            <div class="zt-filter-group">
              <h4>Brand</h4>
              ${brands
                .map(
                  (b) => `
                <label class="zt-check-label">
                  <input type="checkbox" data-filter-type="brands" value="${esc(b)}" ${f.brands.includes(b) ? 'checked' : ''} />
                  <span>${esc(b)}</span>
                </label>
              `
                )
                .join('')}
            </div>

            <div class="zt-filter-group">
              <h4>Max Price: <span id="max-price-val">${formatNaira(f.maxPrice)}</span></h4>
              <input type="range" class="zt-price-range" id="shop-price-range" min="20000" max="2600000" step="20000" value="${f.maxPrice}" />
            </div>

            <div class="zt-filter-group">
              <h4>Storage</h4>
              ${storageOpts
                .map(
                  (s) => `
                <label class="zt-check-label">
                  <input type="checkbox" data-filter-type="storages" value="${s}" ${f.storages.includes(s) ? 'checked' : ''} />
                  <span>${s}</span>
                </label>
              `
                )
                .join('')}
            </div>

            <div class="zt-filter-group">
              <h4>Condition</h4>
              ${condOpts
                .map(
                  (c) => `
                <label class="zt-check-label">
                  <input type="checkbox" data-filter-type="conditions" value="${c}" ${f.conditions.includes(c) ? 'checked' : ''} />
                  <span>${c}</span>
                </label>
              `
                )
                .join('')}
            </div>
          </aside>

          <div>
            ${
              filtered.length
                ? `<div class="zt-product-grid">${filtered.map(renderGridCard).join('')}</div>`
                : `
              <div class="zt-card-panel zt-empty-box">
                <p style="font-weight:800;color:var(--text);font-size:16px;margin-bottom:6px;">No matching devices found</p>
                <p style="font-size:13px;margin-bottom:14px;">Try resetting your filters or searching another model.</p>
                <button type="button" class="zt-btn-primary" id="empty-reset-btn">Reset Filters</button>
              </div>
            `
            }
          </div>
        </div>
      </div>
    `;

    bindCardInteractions(root);

    const toggleMobile = document.getElementById('toggle-mobile-filters');
    if (toggleMobile) {
      toggleMobile.addEventListener('click', () => {
        state.shopFilters.mobileOpen = !state.shopFilters.mobileOpen;
        const sb = document.getElementById('shop-sidebar');
        if (sb) sb.classList.toggle('mobile-open', state.shopFilters.mobileOpen);
      });
    }

    const sortEl = document.getElementById('shop-sort-select');
    if (sortEl) {
      sortEl.addEventListener('change', () => {
        state.shopFilters.sort = sortEl.value;
        renderShop(root);
      });
    }

    root.querySelectorAll('[data-filter-type]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const type = cb.getAttribute('data-filter-type');
        const val = cb.value;
        const arr = state.shopFilters[type];
        if (cb.checked) {
          if (!arr.includes(val)) arr.push(val);
        } else {
          state.shopFilters[type] = arr.filter((x) => x !== val);
        }
        renderShop(root);
      });
    });

    const priceRange = document.getElementById('shop-price-range');
    if (priceRange) {
      priceRange.addEventListener('input', () => {
        const lbl = document.getElementById('max-price-val');
        if (lbl) lbl.textContent = formatNaira(priceRange.value);
      });
      priceRange.addEventListener('change', () => {
        state.shopFilters.maxPrice = parseInt(priceRange.value, 10);
        renderShop(root);
      });
    }

    function resetAllFilters() {
      state.shopFilters = {
        q: '',
        categories: [],
        brands: [],
        storages: [],
        conditions: [],
        maxPrice: 2600000,
        sort: 'featured',
        mobileOpen: false
      };
      const searchInput = document.getElementById('global-search-input');
      if (searchInput) searchInput.value = '';
      if (window.location.hash.includes('?')) {
        window.location.hash = '#/shop';
      } else {
        renderShop(root);
      }
    }

    const clearBtn = document.getElementById('clear-filters-btn');
    const emptyReset = document.getElementById('empty-reset-btn');
    if (clearBtn) clearBtn.addEventListener('click', resetAllFilters);
    if (emptyReset) emptyReset.addEventListener('click', resetAllFilters);
  }

  /* -------------------- PAGE 4: PRODUCT DETAIL PAGE -------------------- */
  function renderProductDetail(root, productId) {
    const product = getProductById(productId);
    if (!product) {
      root.innerHTML = `
        <div class="zt-container" style="padding-top:26px;">
          <div class="zt-card-panel zt-empty-box">
            <h2>Product Not Found</h2>
            <p>The item you selected may have moved or sold out.</p>
            <a href="#/shop" class="zt-btn-primary">Back to Shop</a>
          </div>
        </div>
      `;
      return;
    }

    if (!state.pdpSelection[product.id]) {
      state.pdpSelection[product.id] = {
        storage: product.defaultStorage || (product.storages && product.storages[0]) || 'Standard',
        condition: product.defaultCondition || (product.conditions && product.conditions[0]) || 'Brand New',
        color: (product.colors && product.colors[0]) || 'Standard'
      };
    }

    const sel = state.pdpSelection[product.id];
    const pricing = window.getVariantPricing(product, sel.storage, sel.condition);
    const visual = window.getColorVisual(product, sel.color);
    const deptInfo = DEPT_META[product.category] || { title: 'Shop' };
    const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 5);

    const waMsg = `Hello ZUBBY TECK, I want to order:\n• ${product.name}\n• Storage/Option: ${sel.storage}\n• Condition: ${sel.condition}\n• Color: ${sel.color}\n• Price: ${formatNaira(pricing.price)}`;

    root.innerHTML = `
      <div class="zt-container">
        <div class="zt-breadcrumb" style="margin-top:12px;">
          <a href="#/">Home</a> / <a href="#/${esc(product.category)}">${esc(deptInfo.title)}</a> / <strong>${esc(product.name)}</strong>
        </div>

        <div class="zt-pdp-grid">
          <div class="zt-pdp-stage">
            <img src="${esc(visual.img)}" alt="${esc(product.name)}" id="pdp-main-img" style="filter:${esc(visual.filter)};" />
            <span class="zt-pdp-cond-pill">
              ${sel.condition === 'Brand New' ? '📦 Brand New • Sealed Retail Box' : '✓ Clean Grade-A UK Used • Verified'}
            </span>
          </div>

          <div class="zt-pdp-info">
            <div class="zt-pdp-brand">${esc(product.brand)} &bull; ${esc(deptInfo.title)}</div>
            <h1 class="zt-pdp-title">${esc(product.name)}</h1>

            <div class="zt-pdp-price-bar">
              <span class="zt-pdp-price">${formatNaira(pricing.price)}</span>
              ${pricing.originalPrice ? `<span class="zt-pdp-old">${formatNaira(pricing.originalPrice)}</span>` : ''}
              ${pricing.discountPct > 0 ? `<span class="zt-pdp-save">Save ${pricing.discountPct}%</span>` : ''}
            </div>

            ${
              product.conditions && product.conditions.length > 0
                ? `
              <div class="zt-opt-block">
                <div class="zt-opt-label">Condition: <strong>${esc(sel.condition)}</strong></div>
                <div class="zt-opt-pills">
                  ${product.conditions
                    .map(
                      (c) =>
                        `<button type="button" class="zt-opt-btn ${sel.condition === c ? 'active' : ''}" data-pdp-opt="condition" data-val="${esc(c)}">${esc(c)}</button>`
                    )
                    .join('')}
                </div>
              </div>
            `
                : ''
            }

            ${
              product.storages && product.storages.length > 0
                ? `
              <div class="zt-opt-block">
                <div class="zt-opt-label">Storage / Spec: <strong>${esc(sel.storage)}</strong></div>
                <div class="zt-opt-pills">
                  ${product.storages
                    .map(
                      (s) =>
                        `<button type="button" class="zt-opt-btn ${sel.storage === s ? 'active' : ''}" data-pdp-opt="storage" data-val="${esc(s)}">${esc(s)}</button>`
                    )
                    .join('')}
                </div>
              </div>
            `
                : ''
            }

            ${
              product.colors && product.colors.length > 0
                ? `
              <div class="zt-opt-block">
                <div class="zt-opt-label">Finish / Color: <strong>${esc(sel.color)}</strong></div>
                <div class="zt-opt-pills">
                  ${product.colors
                    .map(
                      (c) =>
                        `<button type="button" class="zt-opt-btn ${sel.color === c ? 'active' : ''}" data-pdp-opt="color" data-val="${esc(c)}">${esc(c)}</button>`
                    )
                    .join('')}
                </div>
              </div>
            `
                : ''
            }

            <div class="zt-pdp-box-note">
              ${
                sel.condition === 'Brand New'
                  ? '<strong>Brand New Sealed:</strong> Factory sealed inside original retail carton with verified warranty.'
                  : '<strong>Grade-A UK Used:</strong> Clean foreign-used device, thoroughly inspected at Zubby Teck Store, Owerri.'
              }
            </div>

            <div class="zt-pdp-actions">
              <button type="button" class="zt-btn-primary" id="pdp-add-btn">Add to Cart</button>
              <button type="button" class="zt-btn-secondary" id="pdp-buy-btn">Buy Now</button>
            </div>

            <a href="${waUrl(waMsg)}" target="_blank" rel="noopener" class="zt-btn-wa">
              Order via WhatsApp (09013007188)
            </a>

            <p class="zt-pdp-desc">${esc(product.description)}</p>

            ${
              product.specs
                ? `
              <table class="zt-specs-table" aria-label="Device specifications">
                <tbody>
                  ${Object.entries(product.specs)
                    .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`)
                    .join('')}
                </tbody>
              </table>
            `
                : ''
            }
          </div>
        </div>

        ${
          related.length
            ? `
          <section class="zt-grid-section" style="margin-top:28px;">
            <div class="zt-strip-head">
              <h2 class="zt-strip-title">More in ${esc(deptInfo.title)}</h2>
              <a href="#/${esc(product.category)}" class="zt-strip-link">View All &rarr;</a>
            </div>
            <div class="zt-product-grid">
              ${related.map(renderGridCard).join('')}
            </div>
          </section>
        `
            : ''
        }
      </div>
    `;

    root.querySelectorAll('[data-pdp-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-pdp-opt');
        const val = btn.getAttribute('data-val');
        state.pdpSelection[product.id][key] = val;
        renderProductDetail(root, product.id);
      });
    });

    const addBtn = document.getElementById('pdp-add-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => addToCart(product.id, sel));
    }

    const buyBtn = document.getElementById('pdp-buy-btn');
    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        addToCart(product.id, sel);
        window.location.hash = '#/checkout';
      });
    }

    bindCardInteractions(root);
  }

  /* -------------------- PAGE 5: CHECKOUT (PAY ON DELIVERY + WHATSAPP ONLY) -------------------- */
  function renderCheckout(root) {
    if (state.cart.length === 0) {
      root.innerHTML = `
        <div class="zt-container" style="padding-top:26px;">
          <div class="zt-card-panel zt-empty-box">
            <h2>Your Cart is Empty</h2>
            <p style="margin-bottom:14px;">Add your desired gadget first to complete pickup or delivery checkout.</p>
            <a href="#/shop" class="zt-btn-primary">Shop ZUBBY TECK</a>
          </div>
        </div>
      `;
      return;
    }

    const subtotal = getCartSubtotal();
    const deliveryFee = state.checkout.delivery === 'delivery' ? STORE.deliveryFee : 0;
    const total = subtotal + deliveryFee;

    root.innerHTML = `
      <div class="zt-container">
        <div class="zt-dept-banner">
          <div>
            <div class="zt-breadcrumb"><a href="#/">Home</a> / <strong>Checkout</strong></div>
            <h1>Complete Your Order</h1>
            <p>Fast Owerri pickup, Pay on Delivery, or instant WhatsApp confirmation.</p>
          </div>
        </div>

        <div class="zt-checkout-grid">
          <form class="zt-card-panel" id="checkout-form">
            <h2>1. Customer Information</h2>
            <div class="zt-form-grid">
              <div class="zt-field">
                <label for="chk-name">Full Name *</label>
                <input type="text" id="chk-name" required placeholder="e.g. Chinedu Okafor" />
              </div>
              <div class="zt-field">
                <label for="chk-phone">Phone / WhatsApp Number *</label>
                <input type="tel" id="chk-phone" required placeholder="e.g. 0803 000 0000" />
              </div>
              <div class="zt-field full">
                <label for="chk-address">Delivery Address / Landmark (Optional for Store Pickup)</label>
                <input type="text" id="chk-address" placeholder="Street, Area, Owerri / Imo State" />
              </div>
              <div class="zt-field full">
                <label for="chk-note">Order Note (Optional)</label>
                <textarea id="chk-note" rows="2" placeholder="Preferred color check, pickup time, etc."></textarea>
              </div>
            </div>

            <h2 style="margin-top:14px;">2. Delivery Method</h2>
            <div class="zt-radio-group">
              <label class="zt-radio-card ${state.checkout.delivery === 'pickup' ? 'selected' : ''}">
                <input type="radio" name="delivery" value="pickup" ${state.checkout.delivery === 'pickup' ? 'checked' : ''} />
                <div>
                  <strong>Pickup at Zubby Teck Store — FREE</strong>
                  <span>Walk in, test your device, and collect at Zubby Teck Store, Owerri.</span>
                </div>
              </label>

              <label class="zt-radio-card ${state.checkout.delivery === 'delivery' ? 'selected' : ''}">
                <input type="radio" name="delivery" value="delivery" ${state.checkout.delivery === 'delivery' ? 'checked' : ''} />
                <div>
                  <strong>Standard Delivery — ${formatNaira(STORE.deliveryFee)}</strong>
                  <span>Fast dispatch to your doorstep in Owerri &amp; environs.</span>
                </div>
              </label>
            </div>

            <h2 style="margin-top:14px;">3. Payment Option</h2>
            <div class="zt-radio-group">
              <label class="zt-radio-card ${state.checkout.payment === 'cod' ? 'selected' : ''}">
                <input type="radio" name="payment" value="cod" ${state.checkout.payment === 'cod' ? 'checked' : ''} />
                <div>
                  <strong>Pay on Delivery (Owerri)</strong>
                  <span>Inspect your device upon delivery or store pickup before paying.</span>
                </div>
              </label>

              <label class="zt-radio-card ${state.checkout.payment === 'whatsapp' ? 'selected' : ''}">
                <input type="radio" name="payment" value="whatsapp" ${state.checkout.payment === 'whatsapp' ? 'checked' : ''} />
                <div>
                  <strong>Order via WhatsApp (09013007188)</strong>
                  <span>Send your complete order directly to our WhatsApp desk for instant confirmation.</span>
                </div>
              </label>
            </div>

            <button type="submit" class="zt-btn-primary" style="width:100%;margin-top:6px;">
              ${state.checkout.payment === 'whatsapp' ? 'Send Order to WhatsApp (09013007188)' : 'Confirm Pay on Delivery Order'}
            </button>
          </form>

          <aside class="zt-card-panel">
            <h2>Order Summary</h2>
            <div>
              ${state.cart
                .map(
                  (item) => `
                <div class="zt-cart-item">
                  <div class="zt-cart-thumb">
                    <img src="${esc(item.image)}" alt="${esc(item.name)}" />
                  </div>
                  <div class="zt-cart-info">
                    <div class="zt-cart-title">${esc(item.name)}</div>
                    <div class="zt-cart-meta">${esc(item.storage)} &bull; ${esc(item.condition)} &bull; Qty ${item.qty}</div>
                    <strong style="font-size:13.5px;display:block;margin-top:4px;">${formatNaira(item.price * item.qty)}</strong>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>

            <div style="margin-top:10px;">
              <div class="zt-summary-row">
                <span>Subtotal</span>
                <strong>${formatNaira(subtotal)}</strong>
              </div>
              <div class="zt-summary-row">
                <span>${state.checkout.delivery === 'pickup' ? 'Pickup at Zubby Teck Store' : 'Standard Delivery'}</span>
                <strong>${deliveryFee === 0 ? 'FREE' : formatNaira(deliveryFee)}</strong>
              </div>
              <div class="zt-summary-row total">
                <span>Total</span>
                <span>${formatNaira(total)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    `;

    root.querySelectorAll('input[name="delivery"]').forEach((r) => {
      r.addEventListener('change', () => {
        state.checkout.delivery = r.value;
        renderCheckout(root);
      });
    });

    root.querySelectorAll('input[name="payment"]').forEach((r) => {
      r.addEventListener('change', () => {
        state.checkout.payment = r.value;
        renderCheckout(root);
      });
    });

    const form = document.getElementById('checkout-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('chk-name').value.trim();
        const phone = document.getElementById('chk-phone').value.trim();
        const address = document.getElementById('chk-address').value.trim();
        const note = document.getElementById('chk-note').value.trim();

        const deliveryLabel =
          state.checkout.delivery === 'pickup'
            ? 'Pickup at Zubby Teck Store, Owerri (FREE)'
            : `Standard Delivery (${formatNaira(STORE.deliveryFee)})`;
        const paymentLabel =
          state.checkout.payment === 'whatsapp' ? 'Order via WhatsApp' : 'Pay on Delivery (Owerri)';

        const summary = [
          `Customer: ${name}`,
          `Phone: ${phone}`,
          address ? `Address: ${address}` : '',
          `Delivery: ${deliveryLabel}`,
          `Payment: ${paymentLabel}`,
          `Total: ${formatNaira(total)}`,
          note ? `Note: ${note}` : ''
        ]
          .filter(Boolean)
          .join('\n');

        const fullMsg = buildWhatsAppCartMessage('\n' + summary);

        if (state.checkout.payment === 'whatsapp') {
          window.open(waUrl(fullMsg), '_blank', 'noopener');
        }

        const orderId = 'ZT-' + Math.floor(100000 + Math.random() * 900000);
        state.cart = [];
        saveJSON(CART_KEY, state.cart);
        updateHeaderBadges();

        root.innerHTML = `
          <div class="zt-container" style="padding-top:26px;">
            <div class="zt-card-panel zt-empty-box" style="max-width:560px;margin:0 auto;">
              <div style="font-size:38px;margin-bottom:8px;">✓</div>
              <h2 style="margin-bottom:6px;">Order Received (${orderId})</h2>
              <p style="margin-bottom:14px;">
                Thank you, <strong>${esc(name)}</strong>! Your <strong>${esc(paymentLabel)}</strong> order via <strong>${esc(deliveryLabel)}</strong> has been recorded.
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
                <a href="${waUrl(fullMsg)}" target="_blank" rel="noopener" class="zt-btn-wa" style="width:auto;">Confirm Faster on WhatsApp (09013007188)</a>
                <a href="#/" class="zt-btn-primary">Continue Shopping</a>
              </div>
            </div>
          </div>
        `;
      });
    }
  }

  /* -------------------- CARD EVENT BINDING -------------------- */
  function bindCardInteractions(scope) {
    scope.querySelectorAll('[data-add-cart]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(btn.getAttribute('data-add-cart'));
      });
    });

    scope.querySelectorAll('[data-wish-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(btn.getAttribute('data-wish-id'));
      });
    });
  }

  /* -------------------- SEARCH SUGGESTIONS & HEADER EVENTS -------------------- */
  function initHeader() {
    const searchForm = document.getElementById('global-search-form');
    const searchInput = document.getElementById('global-search-input');
    const dropdown = document.getElementById('search-dropdown');
    const megaBtn = document.getElementById('mega-toggle-btn');
    const megaMenu = document.getElementById('mega-menu');

    function hideDropdown() {
      if (dropdown) dropdown.hidden = true;
    }

    if (searchInput && dropdown) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        if (q.length < 2) {
          hideDropdown();
          return;
        }
        const matches = PRODUCTS.filter((p) =>
          `${p.name} ${p.brand} ${p.category} ${p.subtitle}`.toLowerCase().includes(q)
        ).slice(0, 6);

        if (!matches.length) {
          dropdown.innerHTML = `<div style="padding:12px;font-size:13px;color:var(--muted);">No products matching "${esc(searchInput.value.trim())}"</div>`;
          dropdown.hidden = false;
          return;
        }

        dropdown.innerHTML =
          matches
            .map(
              (p) => `
            <a href="#/product/${esc(p.id)}" class="zt-sg-item" data-sg-link>
              <div class="zt-sg-thumb"><img src="${esc(p.image)}" alt="${esc(p.name)}" /></div>
              <div class="zt-sg-info">
                <div class="zt-sg-name">${esc(p.name)}</div>
                <div class="zt-sg-price">${formatNaira(p.price)}</div>
              </div>
            </a>
          `
            )
            .join('') +
          `<a href="#/shop?q=${encodeURIComponent(searchInput.value.trim())}" class="zt-sg-all" data-sg-link>View all results for "${esc(searchInput.value.trim())}" &rarr;</a>`;

        dropdown.hidden = false;
        dropdown.querySelectorAll('[data-sg-link]').forEach((a) => a.addEventListener('click', hideDropdown));
      });
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        hideDropdown();
        const q = searchInput.value.trim();
        window.location.hash = q ? `#/shop?q=${encodeURIComponent(q)}` : '#/shop';
      });
    }

    if (megaBtn && megaMenu) {
      megaBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = !megaMenu.hidden;
        megaMenu.hidden = isOpen;
        megaBtn.setAttribute('aria-expanded', String(!isOpen));
      });
      megaMenu.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          megaMenu.hidden = true;
          megaBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    document.addEventListener('click', (e) => {
      if (dropdown && !dropdown.hidden && !e.target.closest('.zt-search-wrap')) hideDropdown();
      if (megaMenu && !megaMenu.hidden && !e.target.closest('#mega-menu') && !e.target.closest('#mega-toggle-btn')) {
        megaMenu.hidden = true;
        if (megaBtn) megaBtn.setAttribute('aria-expanded', 'false');
      }
    });

    const openCart = document.getElementById('open-cart-btn');
    const closeCart = document.getElementById('close-cart-btn');
    const openWish = document.getElementById('open-wishlist-btn');
    const closeWish = document.getElementById('close-wishlist-btn');
    const backdrop = document.getElementById('drawer-backdrop');

    if (openCart) openCart.addEventListener('click', () => openDrawer('cart'));
    if (closeCart) closeCart.addEventListener('click', closeDrawers);
    if (openWish) openWish.addEventListener('click', () => openDrawer('wishlist'));
    if (closeWish) closeWish.addEventListener('click', closeDrawers);
    if (backdrop) backdrop.addEventListener('click', closeDrawers);
  }

  /* -------------------- ROUTER -------------------- */
  function getCurrentRoute() {
    const raw = (window.location.hash || '#/').replace(/^#/, '');
    const [pathPart, queryPart] = raw.split('?');
    const path = pathPart.startsWith('/') ? pathPart : '/' + pathPart;
    const params = new URLSearchParams(queryPart || '');
    return { path, params };
  }

  function highlightActiveNav(path) {
    document.querySelectorAll('#primary-nav a[data-route]').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('data-route') === path);
    });
  }

  function renderRoute() {
    const root = document.getElementById('app-root');
    if (!root) return;

    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }

    const { path, params } = getCurrentRoute();
    highlightActiveNav(path);

    if (path === '/' || path === '') {
      renderHome(root);
    } else if (path === '/shop') {
      const q = params.get('q');
      if (q !== null) {
        state.shopFilters.q = q;
      } else {
        state.shopFilters.q = '';
      }
      renderShop(root);
    } else if (path.startsWith('/product/')) {
      const id = decodeURIComponent(path.replace('/product/', ''));
      renderProductDetail(root, id);
    } else if (path === '/checkout') {
      renderCheckout(root);
    } else {
      const deptKey = path.replace(/^\//, '');
      if (DEPT_META[deptKey]) {
        state.deptSort = 'featured';
        renderDepartment(root, deptKey);
      } else {
        renderHome(root);
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* -------------------- BOOT -------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    updateHeaderBadges();
    initHeader();
    renderRoute();
    window.addEventListener('hashchange', renderRoute);
  });
})();
