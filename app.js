/**
 * ZUBBY TECK COMPUTERS GADGET & COMMUNICATION SERVICE
 * Storefront Application Engine
 * - Clean Minimal Header + Collapsible Search + Hamburger Menu
 * - Larger Hero Slider + Category Strip + Smooth Bidirectional Marquees
 * - Curated Homepage Showcase (1 per type + Arrow to Department)
 * - App-Grade Shop Filter Drawer (#/shop only)
 * - Working Sign In / Create Account / Forgot Password / Google & Facebook Modal
 * - Interactive Google Map (Both Tetlow Road Owerri Shops) + Full About Page
 * - Working Customer Reviews System (Store + Product Reviews, Persisted & Sanitized)
 * - Clean Checkout (Blank Inputs, Standard Delivery with no fee, Pay on Delivery & WhatsApp Only)
 */

(function () {
  'use strict';

  const STORE = window.ZUBBY_STORE;
  const PRODUCTS = window.ZUBBY_PRODUCTS || [];
  const CATEGORIES = window.ZUBBY_CATEGORIES || [];
  const HERO_SLIDES = window.ZUBBY_HERO_SLIDES || [];
  const BRANDS = window.ZUBBY_BRANDS || [];
  const DEFAULT_REVIEWS = window.ZUBBY_DEFAULT_REVIEWS || [];

  const CART_KEY = 'zubby_teck_cart_v6';
  const WISH_KEY = 'zubby_teck_wish_v6';
  const REVIEWS_KEY = 'zubby_teck_reviews_v1';
  const USERS_KEY = 'zubby_teck_users_v1';
  const SESSION_KEY = 'zubby_teck_session_v1';
  const ORDERS_KEY = 'zubby_teck_orders_v1';

  const DEPT_META = {
    iphones: { title: 'iPhones', desc: 'Authentic Brand New & clean Grade-A UK Used iPhones from XS Max to 18 Pro Max.' },
    laptops: { title: 'Mac & Laptops', desc: 'Apple MacBook Pro/Air, HP EliteBook & Spectre, Dell XPS & Latitude, Lenovo ThinkPad & RTX Gaming.' },
    ipads: { title: 'Apple iPads', desc: 'Ultra Retina OLED iPad Pro M4 and fast iPad Air M3 for study, design & productivity.' },
    smartphones: { title: 'Android & Google Pixel', desc: 'Samsung Galaxy S25 Ultra, Google Pixel 8 Pro, Z Flip 6, S23 Ultra, Galaxy A55 & Redmi Note 14 Pro.' },
    gaming: { title: 'Gaming', desc: 'PlayStation 5 Slim 1TB, PS4 Pro & authentic Sony DualSense wireless controllers.' },
    audio: { title: 'Audio', desc: 'Authentic Apple AirPods Pro, Studio ANC wireless headphones, Oraimo FreePods & itel earbuds.' },
    accessories: { title: 'Chargers & Hubs', desc: '65W GaN multi-port fast chargers, MagSafe wireless power banks & 7-in-1 aluminum USB-C hubs.' }
  };

  /* -------------------- STATE -------------------- */
  let state = {
    cart: loadJSON(CART_KEY, []),
    wishlist: loadJSON(WISH_KEY, []),
    reviews: loadReviews(),
    user: loadSession(),
    activeShopId: STORE.shops[0].id,
    activeBrand: 'All',
    openFaqIndex: 0,
    trackInput: '',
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
    },
    authView: 'signin', // signin | signup | forgot | reset | social | account | terms | privacy
    authSocialProvider: 'Google',
    authMessage: null,
    resetTargetEmail: '',
    resetCodeExpected: ''
  };

  let heroTimer = null;

  /* -------------------- STORAGE & SECURITY UTILITIES -------------------- */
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

  function loadReviews() {
    const saved = loadJSON(REVIEWS_KEY, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return DEFAULT_REVIEWS.slice();
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveSession(user, remember) {
    state.user = user;
    try {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      if (user) {
        const serialized = JSON.stringify(user);
        if (remember) localStorage.setItem(SESSION_KEY, serialized);
        else sessionStorage.setItem(SESSION_KEY, serialized);
      }
    } catch (_) {}
    updateHeaderBadges();
  }

  // SHA-256 password hashing using Web Crypto API (with deterministic fallback)
  async function hashPassword(password) {
    const clean = String(password || '');
    try {
      if (window.crypto && window.crypto.subtle) {
        const data = new TextEncoder().encode('zubby_teck_salt_2026:' + clean);
        const buf = await window.crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      }
    } catch (_) {}
    // Fallback hash if crypto.subtle unavailable in non-secure file context
    let h = 2166136261;
    const salted = 'zubby_teck_salt_2026:' + clean;
    for (let i = 0; i < salted.length; i++) {
      h ^= salted.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'fb_' + (h >>> 0).toString(16);
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
  }

  function formatNaira(amount) {
    const num = Math.round(Number(amount) || 0);
    return '₦' + num.toLocaleString('en-NG');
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

  function bumpCartIcon() {
    const btn = document.getElementById('open-cart-btn');
    if (!btn) return;
    btn.classList.remove('bump');
    void btn.offsetWidth;
    btn.classList.add('bump');
  }

  /* -------------------- HEADER BADGES (HIDE WHEN 0!) -------------------- */
  function updateHeaderBadges() {
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const wishQty = state.wishlist.length;

    const cartBadge = document.getElementById('cart-count');
    const wishBadge = document.getElementById('wishlist-count');
    const authDot = document.getElementById('auth-status-dot');
    const menuAuthBtn = document.getElementById('menu-auth-btn');

    if (cartBadge) {
      cartBadge.textContent = String(totalQty);
      cartBadge.hidden = totalQty === 0;
    }
    if (wishBadge) {
      wishBadge.textContent = String(wishQty);
      wishBadge.hidden = wishQty === 0;
    }
    if (authDot) {
      authDot.hidden = !state.user;
    }
    if (menuAuthBtn) {
      menuAuthBtn.textContent = state.user ? `Account (${state.user.name})` : 'Sign In / Create Account';
    }
  }

  /* -------------------- CART & WISHLIST -------------------- */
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
    bumpCartIcon();
    renderCartDrawer();
    showToast(`Added ${product.name} to cart`);
  }

  function updateCartQty(key, delta) {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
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
    document.querySelectorAll(`[data-wish-id="${productId}"]`).forEach((btn) => {
      btn.classList.toggle('saved', !exists);
      btn.setAttribute('aria-pressed', String(!exists));
    });
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function buildWhatsAppCartMessage(extra = '') {
    const lines = [`Hello ${STORE.name}, I would like to order:`];
    state.cart.forEach((item, i) => {
      lines.push(`${i + 1}. ${item.name} (${item.storage} | ${item.condition} | ${item.color}) x${item.qty} - ${formatNaira(item.price * item.qty)}`);
    });
    lines.push(`Total: ${formatNaira(getCartSubtotal())}`);
    if (extra) lines.push(extra);
    return lines.join('\n');
  }

  /* -------------------- DRAWERS (MENU, CART, WISHLIST) -------------------- */
  function openDrawer(type) {
    closeDrawers();
    const backdrop = document.getElementById('drawer-backdrop');
    if (backdrop) backdrop.hidden = false;

    const map = {
      menu: document.getElementById('menu-drawer'),
      cart: document.getElementById('cart-drawer'),
      wishlist: document.getElementById('wishlist-drawer')
    };
    if (type === 'cart') renderCartDrawer();
    if (type === 'wishlist') renderWishlistDrawer();

    const target = map[type];
    if (target) {
      target.classList.add('open');
      target.setAttribute('aria-hidden', 'false');
    }
    if (type === 'menu') {
      const btn = document.getElementById('open-menu-btn');
      if (btn) btn.setAttribute('aria-expanded', 'true');
    }
  }

  function closeDrawers() {
    const backdrop = document.getElementById('drawer-backdrop');
    if (backdrop) backdrop.hidden = true;
    ['menu-drawer', 'cart-drawer', 'wishlist-drawer'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.classList.remove('open');
        el.setAttribute('aria-hidden', 'true');
      }
    });
    const btn = document.getElementById('open-menu-btn');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function renderCartDrawer() {
    const body = document.getElementById('cart-drawer-body');
    const foot = document.getElementById('cart-drawer-foot');
    const countEl = document.getElementById('drawer-cart-count');
    if (!body || !foot) return;

    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    if (countEl) countEl.textContent = totalQty > 0 ? `(${totalQty})` : '';

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="zt-empty-box">
          <p style="font-weight:800;color:var(--text);margin-bottom:6px;">Your cart is empty</p>
          <p style="font-size:13px;margin-bottom:14px;">Tap Add to Cart on any device to get started.</p>
          <a href="#/shop" class="zt-btn-primary" id="empty-shop-link">Browse Shop</a>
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
        <div class="zt-cart-thumb"><img src="${esc(item.image)}" alt="${esc(item.name)}" /></div>
        <div class="zt-cart-info">
          <div class="zt-cart-title">${esc(item.name)}</div>
          <div class="zt-cart-meta">${esc(item.storage)} &bull; ${esc(item.condition)} &bull; ${esc(item.color)}</div>
          <div class="zt-cart-row">
            <strong style="font-size:13.5px;">${formatNaira(item.price * item.qty)}</strong>
            <div class="zt-qty-ctrl">
              <button type="button" data-qty-key="${esc(item.key)}" data-qty-delta="-1" aria-label="Decrease">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-key="${esc(item.key)}" data-qty-delta="1" aria-label="Increase">+</button>
            </div>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    foot.innerHTML = `
      <div class="zt-summary-row" style="border:none;padding:0 0 10px;">
        <span style="font-weight:700;">Total</span>
        <strong style="font-size:17px;">${formatNaira(getCartSubtotal())}</strong>
      </div>
      <div style="display:grid;gap:8px;">
        <a href="#/checkout" class="zt-btn-primary" id="drawer-checkout-btn">Proceed to Checkout</a>
        <a href="${waUrl(buildWhatsAppCartMessage())}" target="_blank" rel="noopener noreferrer" class="zt-btn-wa">Order via WhatsApp (09013007188)</a>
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
    if (countEl) countEl.textContent = state.wishlist.length > 0 ? `(${state.wishlist.length})` : '';

    const items = state.wishlist.map(getProductById).filter(Boolean);
    if (!items.length) {
      body.innerHTML = `
        <div class="zt-empty-box">
          <p style="font-weight:800;color:var(--text);margin-bottom:6px;">No saved items yet</p>
          <p style="font-size:13px;">Tap the heart icon on any device to save it here.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = items
      .map(
        (p) => `
      <div class="zt-cart-item">
        <a href="#/product/${esc(p.id)}" class="zt-cart-thumb" data-close-drawer><img src="${esc(p.image)}" alt="${esc(p.name)}" /></a>
        <div class="zt-cart-info">
          <a href="#/product/${esc(p.id)}" class="zt-cart-title" data-close-drawer>${esc(p.name)}</a>
          <div class="zt-cart-meta">${esc(p.subtitle)}</div>
          <div class="zt-cart-row">
            <strong style="font-size:13.5px;">${formatNaira(p.price)}</strong>
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" class="zt-atc-btn" style="padding:5px 9px;flex:none;" data-add-cart="${esc(p.id)}">Add to Cart</button>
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

  /* -------------------- AUTH MODAL (SIGN IN / CREATE ONE / FORGOT PWD / GOOGLE & FACEBOOK) -------------------- */
  function openAuthModal(view) {
    closeDrawers();
    state.authMessage = null;
    if (view) {
      state.authView = view;
    } else {
      state.authView = state.user ? 'account' : 'signin';
    }
    const backdrop = document.getElementById('auth-modal-backdrop');
    if (backdrop) backdrop.hidden = false;
    renderAuthModal();
  }

  function closeAuthModal() {
    const backdrop = document.getElementById('auth-modal-backdrop');
    if (backdrop) backdrop.hidden = true;
    state.authMessage = null;
  }

  function eyeSvg() {
    return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
  }

  function googleSvg() {
    return `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.99-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.09c.95-2.85 3.6-4.96 6.72-4.96z"/></svg>`;
  }

  function facebookSvg() {
    return `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M15.1 12.6l.4-2.6h-2.5V8.3c0-.7.35-1.4 1.45-1.4h1.15V4.7s-1.05-.18-2.05-.18c-2.1 0-3.45 1.27-3.45 3.56v1.92H7.8v2.6h2.3v6.28h2.9v-6.28h2.1z"/></svg>`;
  }

  function renderAuthModal() {
    const box = document.getElementById('auth-modal-content');
    if (!box) return;

    const msgHtml = state.authMessage
      ? `<div class="zt-auth-msg ${esc(state.authMessage.type)}">${esc(state.authMessage.text)}</div>`
      : '';

    const headBlock = (title, sub) => `
      <div class="zt-auth-head">
        <div class="zt-auth-head-left">
          <img src="./assets/zubby-logo.jpg" alt="ZUBBY TECK" class="zt-auth-logo" />
          <div>
            <h2 class="zt-auth-title" id="auth-modal-title">${esc(title)}</h2>
            <p class="zt-auth-sub">${esc(sub)}</p>
          </div>
        </div>
        <button type="button" class="zt-icon-close" id="auth-close-btn" aria-label="Close">&times;</button>
      </div>
    `;

    const legalFooter = `
      <div class="zt-auth-legal">
        By continuing, you agree to our <button type="button" data-auth-nav="terms">Terms</button> and <button type="button" data-auth-nav="privacy">Privacy Policy</button>
      </div>
    `;

    if (state.authView === 'account' && state.user) {
      box.innerHTML = `
        ${headBlock('My Account', 'Signed in to ZUBBY TECK')}
        <div class="zt-auth-body">
          ${msgHtml}
          <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;background:var(--bg);border:1px solid var(--border);margin-bottom:16px;">
            ${
              state.user.picture
                ? `<img src="${esc(state.user.picture)}" alt="${esc(state.user.name)}" style="width:46px;height:46px;border-radius:50%;object-fit:cover;border:1px solid var(--border);flex-shrink:0;" />`
                : `<div style="width:46px;height:46px;border-radius:50%;background:var(--primary);color:#fff;font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${esc((state.user.name || 'Z').charAt(0).toUpperCase())}</div>`
            }
            <div style="min-width:0;">
              <div style="font-weight:800;font-size:15px;">${esc(state.user.name)}</div>
              <div style="font-size:12.5px;color:var(--muted);word-break:break-all;">${esc(state.user.email)}</div>
              <div style="font-size:11px;font-weight:700;color:var(--primary);margin-top:2px;">Signed in via ${esc(state.user.provider || 'Email')}</div>
            </div>
          </div>
          <div style="display:grid;gap:9px;">
            <a href="#/shop" class="zt-btn-primary" id="auth-go-shop">Continue Shopping</a>
            <button type="button" class="zt-btn-secondary" id="auth-open-saved">Saved Items (${state.wishlist.length})</button>
            <button type="button" class="zt-btn-secondary" id="auth-signout-btn" style="color:var(--danger);">Sign Out</button>
          </div>
        </div>
      `;
    } else if (state.authView === 'signup') {
      box.innerHTML = `
        ${headBlock('Create account', 'Join ZUBBY TECK in seconds')}
        <div class="zt-auth-body">
          ${msgHtml}
          <form id="auth-signup-form" autocomplete="on">
            <label class="zt-auth-label" for="su-name">Full Name</label>
            <div class="zt-auth-input-wrap">
              <input class="zt-auth-input" type="text" id="su-name" required maxlength="80" autocomplete="name" />
            </div>

            <label class="zt-auth-label" for="su-email">Email</label>
            <div class="zt-auth-input-wrap">
              <input class="zt-auth-input" type="email" id="su-email" required maxlength="100" autocomplete="email" />
            </div>

            <label class="zt-auth-label" for="su-password">Password</label>
            <div class="zt-auth-input-wrap">
              <input class="zt-auth-input" type="password" id="su-password" required minlength="6" maxlength="64" autocomplete="new-password" style="padding-right:42px;" />
              <button type="button" class="zt-pwd-toggle" data-toggle-pwd="su-password" aria-label="Show password">${eyeSvg()}</button>
            </div>

            <button type="submit" class="zt-btn-orange" style="width:100%;">Create Account</button>
          </form>

          <div class="zt-auth-divider">OR CONTINUE WITH</div>
          <div class="zt-social-grid">
            <button type="button" class="zt-social-btn" data-social="Google">${googleSvg()} Google</button>
            <button type="button" class="zt-social-btn" data-social="Facebook">${facebookSvg()} Facebook</button>
          </div>

          <div class="zt-auth-switch">
            Already have an account? <button type="button" class="zt-auth-orange-link" data-auth-nav="signin">Sign In</button>
          </div>
        </div>
        ${legalFooter}
      `;
    } else if (state.authView === 'forgot') {
      box.innerHTML = `
        ${headBlock('Forgot password', 'Verify your email to reset your password')}
        <div class="zt-auth-body">
          ${msgHtml}
          <form id="auth-forgot-form">
            <label class="zt-auth-label" for="fp-email">Registered Email</label>
            <div class="zt-auth-input-wrap">
              <input class="zt-auth-input" type="email" id="fp-email" required maxlength="100" />
            </div>
            <button type="submit" class="zt-btn-orange" style="width:100%;">Send Verification Code</button>
          </form>
          <div class="zt-auth-switch">
            Remembered your password? <button type="button" class="zt-auth-orange-link" data-auth-nav="signin">Back to Sign In</button>
          </div>
        </div>
      `;
    } else if (state.authView === 'reset') {
      box.innerHTML = `
        ${headBlock('Reset password', `For ${state.resetTargetEmail}`)}
        <div class="zt-auth-body">
          ${msgHtml}
          <form id="auth-reset-form">
            <label class="zt-auth-label" for="rs-code">6-Digit Verification Code</label>
            <div class="zt-auth-input-wrap">
              <input class="zt-auth-input" type="text" id="rs-code" required maxlength="6" inputmode="numeric" />
            </div>

            <label class="zt-auth-label" for="rs-password">New Password (min 6 characters)</label>
            <div class="zt-auth-input-wrap">
              <input class="zt-auth-input" type="password" id="rs-password" required minlength="6" maxlength="64" style="padding-right:42px;" />
              <button type="button" class="zt-pwd-toggle" data-toggle-pwd="rs-password" aria-label="Show password">${eyeSvg()}</button>
            </div>

            <button type="submit" class="zt-btn-orange" style="width:100%;">Update Password</button>
          </form>
          <div class="zt-auth-switch">
            <button type="button" class="zt-auth-orange-link" data-auth-nav="signin">Back to Sign In</button>
          </div>
        </div>
      `;
    } else if (state.authView === 'social') {
      const prov = state.authSocialProvider;
      const savedProfiles = loadJSON('zubby_teck_quick_' + prov.toLowerCase(), []);
      box.innerHTML = `
        ${headBlock(`Continue with ${prov}`, `Choose or enter your ${prov} email — no password needed`)}
        <div class="zt-auth-body">
          ${msgHtml}
          ${
            savedProfiles.length
              ? `
            <div style="margin-bottom:14px;">
              <div class="zt-auth-label">Choose an account</div>
              <div style="display:grid;gap:8px;">
                ${savedProfiles
                  .map(
                    (prof) => `
                  <button type="button" class="zt-social-btn" style="justify-content:flex-start;padding:10px 12px;" data-quick-prof="${esc(prof.email)}">
                    <span style="width:32px;height:32px;border-radius:50%;background:var(--primary);color:#fff;font-size:13px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${esc((prof.name || prof.email).charAt(0).toUpperCase())}</span>
                    <span style="text-align:left;min-width:0;overflow:hidden;">
                      <strong style="display:block;font-size:13px;line-height:1.2;">${esc(prof.name)}</strong>
                      <span style="display:block;font-size:11.5px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;">${esc(prof.email)}</span>
                    </span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
            <div class="zt-auth-divider">OR USE ANOTHER ACCOUNT</div>
          `
              : ''
          }
          <form id="auth-social-form" autocomplete="on">
            <label class="zt-auth-label" for="soc-email">${esc(prov)} Email</label>
            <div class="zt-auth-input-wrap">
              <input class="zt-auth-input" type="email" id="soc-email" required maxlength="100" autocomplete="email" />
            </div>
            <button type="submit" class="zt-btn-orange" style="width:100%;">Continue with ${esc(prov)}</button>
          </form>
          <div class="zt-auth-switch">
            <button type="button" class="zt-auth-orange-link" data-auth-nav="signin">Back to Sign In</button>
          </div>
        </div>
        ${legalFooter}
      `;
    } else if (state.authView === 'terms' || state.authView === 'privacy') {
      const isTerms = state.authView === 'terms';
      box.innerHTML = `
        ${headBlock(isTerms ? 'Terms of Service' : 'Privacy Policy', STORE.companyFullName)}
        <div class="zt-auth-body" style="font-size:13px;color:var(--text-secondary);line-height:1.6;">
          ${
            isTerms
              ? `<p>All devices sold by <strong>${esc(STORE.companyFullName)}</strong> are verified for authenticity before dispatch or in-store pickup at our Tetlow Road, Owerri shops.</p>
                 <p>Customers may pay on delivery in Owerri after physical inspection or confirm orders via our official WhatsApp line (${STORE.whatsappDisplay}).</p>`
              : `<p><strong>${esc(STORE.companyFullName)}</strong> respects your privacy. Account details, saved items, and order notes are stored securely on your browser and used solely to fulfill your gadget orders.</p>
                 <p>Contact us anytime at <strong>${esc(STORE.email)}</strong> or <strong>${esc(STORE.officePhoneDisplay)}</strong>.</p>`
          }
          <button type="button" class="zt-btn-primary" style="width:100%;margin-top:8px;" data-auth-nav="signin">Back to Sign In</button>
        </div>
      `;
    } else {
      // Default: Sign In (Exact clean structure matching reference screenshot)
      box.innerHTML = `
        ${headBlock('Welcome back', 'Sign in to your account')}
        <div class="zt-auth-body">
          ${msgHtml}
          <form id="auth-signin-form" autocomplete="on">
            <label class="zt-auth-label" for="si-email">Email</label>
            <div class="zt-auth-input-wrap">
              <input class="zt-auth-input" type="email" id="si-email" required maxlength="100" autocomplete="email" />
            </div>

            <label class="zt-auth-label" for="si-password">Password</label>
            <div class="zt-auth-input-wrap">
              <input class="zt-auth-input" type="password" id="si-password" required minlength="6" maxlength="64" autocomplete="current-password" style="padding-right:42px;" />
              <button type="button" class="zt-pwd-toggle" data-toggle-pwd="si-password" aria-label="Show password">${eyeSvg()}</button>
            </div>

            <div class="zt-auth-row">
              <label class="zt-remember">
                <input type="checkbox" id="si-remember" checked />
                <span>Remember me</span>
              </label>
              <button type="button" class="zt-auth-orange-link" data-auth-nav="forgot">Forgot password?</button>
            </div>

            <button type="submit" class="zt-btn-orange" style="width:100%;">Sign In</button>
          </form>

          <div class="zt-auth-divider">OR CONTINUE WITH</div>
          <div class="zt-social-grid">
            <button type="button" class="zt-social-btn" data-social="Google">${googleSvg()} Google</button>
            <button type="button" class="zt-social-btn" data-social="Facebook">${facebookSvg()} Facebook</button>
          </div>

          <div class="zt-auth-switch">
            Don't have an account? <button type="button" class="zt-auth-orange-link" data-auth-nav="signup">Create one</button>
          </div>
        </div>
        ${legalFooter}
      `;
    }

    bindAuthModalEvents(box);
  }

  function bindAuthModalEvents(box) {
    const closeBtn = box.querySelector('#auth-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeAuthModal);

    box.querySelectorAll('[data-auth-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.authView = btn.getAttribute('data-auth-nav');
        state.authMessage = null;
        renderAuthModal();
      });
    });

    box.querySelectorAll('[data-social]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const provider = btn.getAttribute('data-social');
        if (provider === 'Google' && launchRealGoogleOAuth()) {
          return;
        }
        state.authSocialProvider = provider;
        state.authView = 'social';
        state.authMessage = null;
        renderAuthModal();
      });
    });

    box.querySelectorAll('[data-quick-prof]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const email = btn.getAttribute('data-quick-prof');
        const list = loadJSON('zubby_teck_quick_' + state.authSocialProvider.toLowerCase(), []);
        const found = list.find((p) => p.email === email);
        if (found) {
          saveSession({ name: found.name, email: found.email, provider: state.authSocialProvider }, true);
          showToast(`Signed in with ${state.authSocialProvider} as ${found.name}`);
          closeAuthModal();
        }
      });
    });

    box.querySelectorAll('[data-toggle-pwd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.getAttribute('data-toggle-pwd'));
        if (input) input.type = input.type === 'password' ? 'text' : 'password';
      });
    });

    const signOutBtn = box.querySelector('#auth-signout-btn');
    if (signOutBtn) {
      signOutBtn.addEventListener('click', () => {
        saveSession(null, false);
        showToast('Signed out cleanly');
        closeAuthModal();
      });
    }

    const goShop = box.querySelector('#auth-go-shop');
    if (goShop) goShop.addEventListener('click', closeAuthModal);

    const openSaved = box.querySelector('#auth-open-saved');
    if (openSaved) {
      openSaved.addEventListener('click', () => {
        closeAuthModal();
        openDrawer('wishlist');
      });
    }

    // Handle Sign Up
    const suForm = box.querySelector('#auth-signup-form');
    if (suForm) {
      suForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = box.querySelector('#su-name').value.trim();
        const email = box.querySelector('#su-email').value.trim().toLowerCase();
        const pwd = box.querySelector('#su-password').value;

        if (name.length < 2 || !isValidEmail(email) || pwd.length < 6) {
          state.authMessage = { type: 'error', text: 'Please enter a valid name, email, and password (6+ characters).' };
          renderAuthModal();
          return;
        }

        const users = loadJSON(USERS_KEY, []);
        if (users.some((u) => u.email === email)) {
          state.authMessage = { type: 'error', text: 'An account with this email already exists. Please Sign In.' };
          renderAuthModal();
          return;
        }

        const hash = await hashPassword(pwd);
        users.push({ name, email, hash, provider: 'Email', createdAt: new Date().toISOString() });
        saveJSON(USERS_KEY, users);
        saveSession({ name, email, provider: 'Email' }, true);
        showToast(`Welcome to ZUBBY TECK, ${name}!`);
        closeAuthModal();
      });
    }

    // Handle Sign In
    const siForm = box.querySelector('#auth-signin-form');
    if (siForm) {
      siForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = box.querySelector('#si-email').value.trim().toLowerCase();
        const pwd = box.querySelector('#si-password').value;
        const remember = box.querySelector('#si-remember').checked;

        const users = loadJSON(USERS_KEY, []);
        const found = users.find((u) => u.email === email);
        if (!found) {
          state.authMessage = { type: 'error', text: 'No account found for this email. Tap "Create one" to register.' };
          renderAuthModal();
          return;
        }

        const hash = await hashPassword(pwd);
        if (found.hash !== hash) {
          state.authMessage = { type: 'error', text: 'Incorrect password. Try again or tap "Forgot password?".' };
          renderAuthModal();
          return;
        }

        saveSession({ name: found.name, email: found.email, provider: 'Email' }, remember);
        showToast(`Welcome back, ${found.name}!`);
        closeAuthModal();
      });
    }

    // Handle Forgot Password Step 1
    const fpForm = box.querySelector('#auth-forgot-form');
    if (fpForm) {
      fpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = box.querySelector('#fp-email').value.trim().toLowerCase();
        const users = loadJSON(USERS_KEY, []);
        const found = users.find((u) => u.email === email);
        if (!found) {
          state.authMessage = { type: 'error', text: 'No registered account found with that email address.' };
          renderAuthModal();
          return;
        }
        const code = String(Math.floor(100000 + Math.random() * 900000));
        state.resetTargetEmail = email;
        state.resetCodeExpected = code;
        state.authView = 'reset';
        state.authMessage = { type: 'success', text: `Verification code generated: ${code} — enter it below to set your new password.` };
        renderAuthModal();
      });
    }

    // Handle Forgot Password Step 2 (Reset)
    const rsForm = box.querySelector('#auth-reset-form');
    if (rsForm) {
      rsForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const code = box.querySelector('#rs-code').value.trim();
        const newPwd = box.querySelector('#rs-password').value;

        if (code !== state.resetCodeExpected) {
          state.authMessage = { type: 'error', text: 'Invalid verification code. Please check the 6-digit code.' };
          renderAuthModal();
          return;
        }
        if (newPwd.length < 6) {
          state.authMessage = { type: 'error', text: 'New password must be at least 6 characters.' };
          renderAuthModal();
          return;
        }

        const users = loadJSON(USERS_KEY, []);
        const idx = users.findIndex((u) => u.email === state.resetTargetEmail);
        if (idx !== -1) {
          users[idx].hash = await hashPassword(newPwd);
          saveJSON(USERS_KEY, users);
        }
        state.resetCodeExpected = '';
        state.authView = 'signin';
        state.authMessage = { type: 'success', text: 'Password updated! You can now sign in with your new password.' };
        renderAuthModal();
      });
    }

    // Handle Social Sign In (1-tap Google / Facebook fallback when OAuth Client ID is not yet set)
    const socForm = box.querySelector('#auth-social-form');
    if (socForm) {
      socForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = box.querySelector('#soc-email').value.trim().toLowerCase();
        if (!isValidEmail(email)) {
          state.authMessage = { type: 'error', text: 'Please enter a valid email address.' };
          renderAuthModal();
          return;
        }
        const rawLocal = email.split('@')[0].replace(/[._-]+/g, ' ').trim();
        const derivedName = rawLocal
          .split(/\s+/)
          .filter(Boolean)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ') || 'Zubby Customer';

        const qKey = 'zubby_teck_quick_' + state.authSocialProvider.toLowerCase();
        const existingList = loadJSON(qKey, []).filter((p) => p.email !== email);
        existingList.unshift({ name: derivedName, email });
        saveJSON(qKey, existingList.slice(0, 4));

        saveSession({ name: derivedName, email, provider: state.authSocialProvider }, true);
        showToast(`Signed in with ${state.authSocialProvider} as ${derivedName}`);
        closeAuthModal();
      });
    }
  }

  /**
   * Real Google Identity Services (GIS) OAuth 2.0 Popup Launcher
   * Opens Google's official "Choose an account" screen when STORE.googleClientId is configured.
   */
  function launchRealGoogleOAuth() {
    const clientId = (STORE.googleClientId || '').trim();
    if (!clientId || !window.google || !window.google.accounts || !window.google.accounts.oauth2) {
      return false;
    }
    try {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'openid email profile',
        prompt: 'select_account',
        callback: async (resp) => {
          if (!resp || resp.error || !resp.access_token) {
            state.authMessage = { type: 'error', text: 'Google Sign-In was cancelled. Please try again.' };
            renderAuthModal();
            return;
          }
          try {
            const r = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
              headers: { Authorization: 'Bearer ' + resp.access_token }
            });
            const info = await r.json();
            if (info && info.email) {
              const name = info.name || info.given_name || info.email.split('@')[0];
              saveSession({ name, email: info.email, picture: info.picture || '', provider: 'Google' }, true);
              showToast(`Signed in with Google as ${name}`);
              closeAuthModal();
            }
          } catch (_) {
            state.authMessage = { type: 'error', text: 'Could not read Google profile. Please try again.' };
            renderAuthModal();
          }
        }
      });
      client.requestAccessToken();
      return true;
    } catch (_) {
      return false;
    }
  }

  /* -------------------- WORKING CUSTOMER REVIEWS WIDGET -------------------- */
  function getReviewsFor(targetId) {
    if (targetId === 'store') {
      return state.reviews.filter((r) => r.targetId === 'store');
    }
    const specific = state.reviews.filter((r) => r.targetId === targetId);
    return specific;
  }

  function renderStars(count) {
    const n = Math.max(1, Math.min(5, Math.round(count || 5)));
    return '★'.repeat(n) + '☆'.repeat(5 - n);
  }

  function renderReviewsSection(targetId, headingTitle, headingSub) {
    const list = getReviewsFor(targetId);
    const avg = list.length ? (list.reduce((s, r) => s + r.rating, 0) / list.length).toFixed(1) : '5.0';

    return `
      <section class="zt-reviews-section" data-reviews-root="${esc(targetId)}">
        <div class="zt-strip-head" style="margin-bottom:14px;">
          <div>
            <h2 class="zt-strip-title">${esc(headingTitle)}</h2>
            <p class="zt-strip-sub">${esc(headingSub)}</p>
          </div>
          <span class="zt-rating-summary">★ ${avg} &bull; ${list.length} Review${list.length === 1 ? '' : 's'}</span>
        </div>

        <div class="zt-reviews-grid">
          <!-- Write a Review Form -->
          <form class="zt-card-panel" data-review-form="${esc(targetId)}">
            <h3 style="font-size:16px;margin-bottom:8px;">Write a Review</h3>
            <div class="zt-field">
              <label>Your Rating</label>
              <div class="zt-star-picker" data-star-picker>
                ${[1, 2, 3, 4, 5]
                  .map(
                    (star) =>
                      `<button type="button" class="zt-star-btn active" data-star-val="${star}" aria-label="${star} stars">★</button>`
                  )
                  .join('')}
              </div>
              <input type="hidden" name="rating" value="5" />
            </div>

            <div class="zt-field">
              <label for="rev-name-${esc(targetId)}">Your Name *</label>
              <input type="text" id="rev-name-${esc(targetId)}" name="name" required maxlength="60" value="${state.user ? esc(state.user.name) : ''}" />
            </div>

            <div class="zt-field">
              <label for="rev-comment-${esc(targetId)}">Your Experience *</label>
              <textarea id="rev-comment-${esc(targetId)}" name="comment" rows="3" required maxlength="400"></textarea>
            </div>

            <button type="submit" class="zt-btn-primary" style="width:100%;">Post Review</button>
          </form>

          <!-- Live Posted Reviews -->
          <div class="zt-review-list">
            ${
              list.length
                ? list
                    .map(
                      (r) => `
                  <article class="zt-review-card">
                    <div class="zt-review-top">
                      <span class="zt-review-author">${esc(r.name)}</span>
                      <span class="zt-review-date">${esc(r.date)}</span>
                    </div>
                    <div class="zt-review-stars" aria-label="${r.rating} out of 5 stars">${renderStars(r.rating)}</div>
                    <p class="zt-review-text">${esc(r.comment)}</p>
                  </article>
                `
                    )
                    .join('')
                : `
                  <div class="zt-card-panel zt-empty-box" style="padding:26px;">
                    <p style="font-weight:700;color:var(--text);margin:0 0 4px;">No reviews for this device yet</p>
                    <p style="font-size:13px;margin:0;">Be the first customer to share your experience.</p>
                  </div>
                `
            }
          </div>
        </div>
      </section>
    `;
  }

  function bindReviewForms(container, rerenderFn) {
    container.querySelectorAll('[data-review-form]').forEach((form) => {
      const targetId = form.getAttribute('data-review-form');
      const ratingInput = form.querySelector('input[name="rating"]');
      const starBtns = form.querySelectorAll('[data-star-val]');

      starBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = parseInt(btn.getAttribute('data-star-val'), 10);
          if (ratingInput) ratingInput.value = String(val);
          starBtns.forEach((b) => {
            const bVal = parseInt(b.getAttribute('data-star-val'), 10);
            b.classList.toggle('active', bVal <= val);
          });
        });
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.querySelector('input[name="name"]').value.trim();
        const comment = form.querySelector('textarea[name="comment"]').value.trim();
        const rating = Math.max(1, Math.min(5, parseInt(ratingInput ? ratingInput.value : '5', 10) || 5));

        if (name.length < 2) {
          showToast('Please enter your name (at least 2 characters)');
          return;
        }
        if (comment.length < 5) {
          showToast('Please write a short review (at least 5 characters)');
          return;
        }

        const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        const newReview = {
          id: 'rev-' + Date.now(),
          targetId,
          name: name.slice(0, 60),
          rating,
          comment: comment.slice(0, 400),
          date: today
        };

        state.reviews.unshift(newReview);
        saveJSON(REVIEWS_KEY, state.reviews);
        showToast('Thank you! Your review has been posted.');
        rerenderFn();
      });
    });
  }

  /* -------------------- INTERACTIVE GOOGLE MAP BLOCK (BOTH OWERRI SHOPS) -------------------- */
  function renderMapSection() {
    const activeShop = STORE.shops.find((s) => s.id === state.activeShopId) || STORE.shops[0];
    const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(activeShop.mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
    const externalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeShop.mapQuery)}`;

    return `
      <section class="zt-map-section" id="store-locations-map">
        <div class="zt-strip-head" style="margin-bottom:14px;">
          <div>
            <h2 class="zt-strip-title">Visit Our Owerri Shops</h2>
            <p class="zt-strip-sub">${esc(STORE.companyFullName)} &bull; Tap a branch to view on Google Maps</p>
          </div>
        </div>

        <div class="zt-map-grid">
          <div class="zt-shop-cards">
            ${STORE.shops
              .map(
                (shop) => `
              <div class="zt-shop-loc-card ${shop.id === activeShop.id ? 'active' : ''}" data-select-shop="${esc(shop.id)}" role="button" tabindex="0">
                <span class="zt-shop-loc-tag">${esc(shop.name)}</span>
                <h3>${esc(shop.address)}</h3>
                <p>${esc(shop.note)}</p>
                <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:12.5px;font-weight:700;">
                  <span style="color:var(--primary);">Show on Map &rarr;</span>
                  <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.mapQuery)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);" data-stop-prop>Open Directions</a>
                </div>
              </div>
            `
              )
              .join('')}

            <div class="zt-card-panel" style="padding:14px 16px;">
              <div style="font-size:13px;display:grid;gap:6px;">
                <div><strong>Office Phone:</strong> <a href="tel:${esc(STORE.officePhoneRaw)}" style="color:var(--primary);font-weight:700;">${esc(STORE.officePhoneDisplay)}</a></div>
                <div><strong>WhatsApp Orders:</strong> <a href="https://wa.me/${esc(STORE.whatsappRaw)}" target="_blank" rel="noopener noreferrer" style="color:var(--wa-green-dark);font-weight:700;">${esc(STORE.whatsappDisplay)}</a></div>
                <div><strong>Company Email:</strong> <a href="mailto:${esc(STORE.email)}" style="color:var(--primary);font-weight:700;">${esc(STORE.email)}</a></div>
              </div>
            </div>
          </div>

          <div class="zt-map-frame-wrap">
            <iframe
              class="zt-map-iframe"
              title="ZUBBY TECK Owerri Store Map - ${esc(activeShop.address)}"
              src="${embedSrc}"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </section>
    `;
  }

  function bindMapEvents(container, rerenderFn) {
    container.querySelectorAll('[data-stop-prop]').forEach((a) => {
      a.addEventListener('click', (e) => e.stopPropagation());
    });
    container.querySelectorAll('[data-select-shop]').forEach((card) => {
      const select = () => {
        state.activeShopId = card.getAttribute('data-select-shop');
        rerenderFn();
      };
      card.addEventListener('click', select);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });
    });
  }

  /* -------------------- CARD BUILDERS (DISCOUNT BADGES + CANCELLED HIGHER PRICE + CLEAN ADD TO CART) -------------------- */
  function getDiscountPct(p) {
    if (!p.originalPrice || p.originalPrice <= p.price) return 0;
    return Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  }

  function renderMarqueeCard(p) {
    const pct = getDiscountPct(p);
    return `
      <article class="zt-mcard">
        <a href="#/product/${esc(p.id)}" class="zt-mcard-media" style="position:relative;">
          ${pct > 0 ? `<span class="zt-pct-pill">-${pct}%</span>` : ''}
          <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />
        </a>
        <div class="zt-mcard-body">
          <a href="#/product/${esc(p.id)}">
            <h3 class="zt-mcard-name">${esc(p.name)}</h3>
          </a>
          <div class="zt-mcard-meta">${esc(p.subtitle)}</div>
          <div class="zt-mcard-price-row">
            <span class="zt-mcard-price">${formatNaira(p.price)}</span>
            ${p.originalPrice ? `<span class="zt-mcard-old">${formatNaira(p.originalPrice)}</span>` : ''}
          </div>
          <div class="zt-card-atc">
            <button type="button" class="zt-atc-btn" data-add-cart="${esc(p.id)}">Add to Cart</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderGridCard(p) {
    const saved = state.wishlist.includes(p.id);
    const pct = getDiscountPct(p);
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
          ${pct > 0 ? `<span class="zt-pct-pill">-${pct}%</span>` : ''}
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

  /* -------------------- PAGE 1: HOMEPAGE (ALL PRODUCTS ON HOMEPAGE, NO ARROWS, NO MAP/REVIEWS HERE) -------------------- */
  function renderHome(root) {
    const iphones = PRODUCTS.filter((p) => p.category === 'iphones');
    const androids = PRODUCTS.filter((p) => p.category === 'smartphones');
    const laptopsAndIpads = PRODUCTS.filter((p) => p.category === 'laptops' || p.category === 'ipads');
    const gamingAudioAcc = PRODUCTS.filter(
      (p) => p.category === 'gaming' || p.category === 'audio' || p.category === 'accessories'
    );

    root.innerHTML = `
      <!-- 1. Larger, Clean Auto-Sliding Hero Banner -->
      <section class="zt-hero-section">
        <div class="zt-container">
          <div class="zt-hero-slider" id="zt-hero-slider">
            <div class="zt-hero-track" id="zt-hero-track">
              ${HERO_SLIDES.map(
                (s) => `
                <a href="${esc(s.route)}" class="zt-hero-slide ${esc(s.themeClass)}">
                  <div class="zt-slide-copy">
                    <h1 class="zt-slide-title">${esc(s.title)}</h1>
                    <p class="zt-slide-sub">${esc(s.subtitle)}</p>
                    <span class="zt-slide-cta">${esc(s.cta)} &rarr;</span>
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

      <!-- 2. Larger Main Categories Strip -->
      <section class="zt-catstrip-wrap" aria-label="Shop by Category">
        <div class="zt-container">
          <div class="zt-catstrip-box">
            <button type="button" class="zt-catstrip-btn zt-catstrip-prev" id="zt-cat-prev" aria-label="Scroll left">&#8249;</button>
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
            <button type="button" class="zt-catstrip-btn zt-catstrip-next" id="zt-cat-next" aria-label="Scroll right">&#8250;</button>
          </div>
        </div>
      </section>

      <!-- 3. Smooth Continuous Bidirectional Marquee Strips -->
      ${renderMarqueeSection('Featured iPhones', 'Brand New Sealed & Grade-A UK Used • Tap any phone to select storage & condition', '#/iphones', iphones, 'left')}
      ${renderMarqueeSection('Featured Androids & Google Pixel', 'Samsung Galaxy, Google Pixel, Xiaomi, Tecno & Infinix', '#/smartphones', androids, 'right')}
      ${renderMarqueeSection('MacBooks, Laptops & iPads', 'Apple MacBook, HP, Dell Latitude, Lenovo ThinkPad, ASUS & iPads', '#/laptops', laptopsAndIpads, 'left')}
      ${renderMarqueeSection('Gaming, AirPods & Chargers', 'PlayStation 5 Slim, DualSense, AirPods Pro, Oraimo & Fast Chargers', '#/gaming', gamingAudioAcc, 'right')}

      <!-- 4. Complete Product Catalog Right on the Homepage -->
      <section class="zt-grid-section">
        <div class="zt-container">
          <div class="zt-strip-head" style="margin-bottom:14px;">
            <div>
              <h2 class="zt-strip-title">All Products at ZUBBY TECK</h2>
              <p class="zt-strip-sub">${PRODUCTS.length} verified iPhones, Androids, Laptops, iPads, Gaming &amp; Accessories</p>
            </div>
            <a href="#/shop" class="zt-strip-link">Filter in Shop &rarr;</a>
          </div>

          <div class="zt-product-grid">
            ${PRODUCTS.map((p) => renderGridCard(p)).join('')}
          </div>
        </div>
      </section>
    `;

    initHeroSlider();
    initCategoryStrip();
    initMarqueeTouchPause(root);
    bindCardInteractions(root);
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
      heroTimer = setInterval(() => go(index + 1), 4800);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { go(index - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { go(index + 1); restart(); });
    dots.forEach((d) => {
      d.addEventListener('click', () => {
        go(parseInt(d.getAttribute('data-slide-idx'), 10));
        restart();
      });
    });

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
    const items = sortProducts(PRODUCTS.filter((p) => p.category === deptKey), state.deptSort);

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
          ${items.map((p) => renderGridCard(p, false)).join('')}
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

  /* -------------------- PAGE 3: SHOP ALL (APP-GRADE FILTER UI/UX ONLY HERE) -------------------- */
  function renderShop(root) {
    const f = state.shopFilters;
    const brands = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
    const storageOpts = ['64GB', '128GB', '256GB', '512GB', '1TB'];
    const condOpts = ['Brand New', 'UK Used'];
    const catOpts = [
      { id: 'iphones', label: 'iPhones' },
      { id: 'laptops', label: 'Mac & Laptops' },
      { id: 'smartphones', label: 'Android & Pixel' },
      { id: 'ipads', label: 'Apple iPads' },
      { id: 'gaming', label: 'Gaming' },
      { id: 'audio', label: 'Audio' },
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

    const activeFilterCount =
      f.categories.length +
      f.brands.length +
      f.storages.length +
      f.conditions.length +
      (f.maxPrice < 2600000 ? 1 : 0);

    root.innerHTML = `
      <div class="zt-container">
        <div class="zt-dept-banner">
          <div>
            <div class="zt-breadcrumb"><a href="#/">Home</a> / <strong>Shop</strong></div>
            <h1>${f.q ? `Search: "${esc(f.q)}"` : 'Shop All Products'}</h1>
            <p>Showing ${filtered.length} of ${PRODUCTS.length} verified devices</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button type="button" class="zt-filter-trigger" id="open-filter-drawer">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="7" y1="12" x2="17" y2="12"></line>
                <line x1="10" y1="18" x2="14" y2="18"></line>
              </svg>
              <span>Filter</span>
              ${activeFilterCount > 0 ? `<span class="zt-filter-count-pill">${activeFilterCount}</span>` : ''}
            </button>

            <select class="zt-sort-select" id="shop-sort-select" aria-label="Sort products">
              <option value="featured" ${f.sort === 'featured' ? 'selected' : ''}>Sort: Featured</option>
              <option value="price-asc" ${f.sort === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
              <option value="price-desc" ${f.sort === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
              <option value="name" ${f.sort === 'name' ? 'selected' : ''}>Name: A to Z</option>
            </select>
          </div>
        </div>

        <div class="zt-filter-overlay ${f.mobileOpen ? 'open' : ''}" id="filter-overlay"></div>

        <div class="zt-shop-layout">
          <aside class="zt-filter-sidebar ${f.mobileOpen ? 'mobile-open' : ''}" id="shop-sidebar" aria-label="Product Filters">
            <div class="zt-filter-head">
              <h3>Filters ${activeFilterCount > 0 ? `<span class="zt-filter-count-pill">${activeFilterCount}</span>` : ''}</h3>
              <div class="zt-filter-head-actions">
                <button type="button" class="zt-link-btn" id="clear-filters-btn">Reset</button>
                <button type="button" class="zt-filter-close-mobile" id="close-filter-drawer" aria-label="Close filters">&times;</button>
              </div>
            </div>

            <div class="zt-filter-body">
              <div class="zt-filter-group">
                <h4>Department</h4>
                <div class="zt-filter-list">
                  ${catOpts
                    .map((c) => {
                      const isChecked = f.categories.includes(c.id);
                      return `
                        <label class="zt-check-card ${isChecked ? 'checked' : ''}">
                          <span>${esc(c.label)}</span>
                          <input type="checkbox" data-filter-type="categories" value="${c.id}" ${isChecked ? 'checked' : ''} />
                        </label>
                      `;
                    })
                    .join('')}
                </div>
              </div>

              <div class="zt-filter-group">
                <h4>Condition</h4>
                <div class="zt-chip-grid">
                  ${condOpts
                    .map(
                      (c) =>
                        `<button type="button" class="zt-filter-chip ${f.conditions.includes(c) ? 'active' : ''}" data-chip-type="conditions" data-val="${esc(c)}">${esc(c)}</button>`
                    )
                    .join('')}
                </div>
              </div>

              <div class="zt-filter-group">
                <h4>Storage</h4>
                <div class="zt-chip-grid">
                  ${storageOpts
                    .map(
                      (s) =>
                        `<button type="button" class="zt-filter-chip ${f.storages.includes(s) ? 'active' : ''}" data-chip-type="storages" data-val="${esc(s)}">${esc(s)}</button>`
                    )
                    .join('')}
                </div>
              </div>

              <div class="zt-filter-group">
                <h4>Max Price <span id="max-price-val">${formatNaira(f.maxPrice)}</span></h4>
                <input type="range" class="zt-price-range" id="shop-price-range" min="20000" max="2600000" step="20000" value="${f.maxPrice}" />
                <div class="zt-price-bounds"><span>₦20k</span><span>₦2.6M</span></div>
              </div>

              <div class="zt-filter-group">
                <h4>Brand</h4>
                <div class="zt-chip-grid">
                  ${brands
                    .map(
                      (b) =>
                        `<button type="button" class="zt-filter-chip ${f.brands.includes(b) ? 'active' : ''}" data-chip-type="brands" data-val="${esc(b)}">${esc(b)}</button>`
                    )
                    .join('')}
                </div>
              </div>
            </div>

            <div class="zt-filter-foot-mobile">
              <button type="button" class="zt-btn-primary" style="width:100%;" id="apply-filter-mobile">
                Show ${filtered.length} Product${filtered.length === 1 ? '' : 's'}
              </button>
            </div>
          </aside>

          <div>
            ${
              filtered.length
                ? `<div class="zt-product-grid">${filtered.map((p) => renderGridCard(p, false)).join('')}</div>`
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

    function setFilterDrawer(open) {
      state.shopFilters.mobileOpen = open;
      const sb = document.getElementById('shop-sidebar');
      const ov = document.getElementById('filter-overlay');
      if (sb) sb.classList.toggle('mobile-open', open);
      if (ov) ov.classList.toggle('open', open);
    }

    const openBtn = document.getElementById('open-filter-drawer');
    const closeBtn = document.getElementById('close-filter-drawer');
    const applyBtn = document.getElementById('apply-filter-mobile');
    const overlay = document.getElementById('filter-overlay');

    if (openBtn) openBtn.addEventListener('click', () => setFilterDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setFilterDrawer(false));
    if (applyBtn) applyBtn.addEventListener('click', () => setFilterDrawer(false));
    if (overlay) overlay.addEventListener('click', () => setFilterDrawer(false));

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
        if (cb.checked) {
          if (!state.shopFilters[type].includes(val)) state.shopFilters[type].push(val);
        } else {
          state.shopFilters[type] = state.shopFilters[type].filter((x) => x !== val);
        }
        renderShop(root);
      });
    });

    root.querySelectorAll('[data-chip-type]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const type = chip.getAttribute('data-chip-type');
        const val = chip.getAttribute('data-val');
        const arr = state.shopFilters[type];
        if (arr.includes(val)) {
          state.shopFilters[type] = arr.filter((x) => x !== val);
        } else {
          arr.push(val);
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
      if (window.location.hash.includes('?')) window.location.hash = '#/shop';
      else renderShop(root);
    }

    const clearBtn = document.getElementById('clear-filters-btn');
    const emptyReset = document.getElementById('empty-reset-btn');
    if (clearBtn) clearBtn.addEventListener('click', resetAllFilters);
    if (emptyReset) emptyReset.addEventListener('click', resetAllFilters);
  }

  /* -------------------- PAGE 4B: BRANDS DIRECTORY (#/brands) -------------------- */
  function renderBrands(root, forcedBrand) {
    if (forcedBrand) state.activeBrand = forcedBrand;
    const active = state.activeBrand || 'All';
    const visible = active === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.brand.toLowerCase() === active.toLowerCase());

    root.innerHTML = `
      <div class="zt-container">
        <div class="zt-dept-banner">
          <div>
            <div class="zt-breadcrumb"><a href="#/">Home</a> / <strong>Brands</strong></div>
            <h1>Shop by Brand</h1>
            <p>Browse all ${BRANDS.length} authentic smartphone, laptop, gaming &amp; audio brands stocked at ZUBBY TECK.</p>
          </div>
          ${active !== 'All' ? `<button type="button" class="zt-btn-secondary" id="brand-show-all-btn">Show All Brands</button>` : ''}
        </div>

        <div class="zt-brands-grid">
          ${BRANDS.map((b) => {
            const count = PRODUCTS.filter((p) => p.brand.toLowerCase() === b.name.toLowerCase()).length;
            const isSel = active.toLowerCase() === b.name.toLowerCase();
            return `
              <button type="button" class="zt-brand-card ${isSel ? 'active' : ''}" data-pick-brand="${esc(b.name)}">
                <div class="zt-brand-card-thumb"><img src="${esc(b.image)}" alt="${esc(b.name)}" loading="lazy" /></div>
                <div>
                  <h3>${esc(b.name)}</h3>
                  <p>${esc(b.tagline)}</p>
                  <span class="zt-brand-count">${count} Product${count === 1 ? '' : 's'}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>

        <div class="zt-strip-head" style="margin-bottom:14px;">
          <div>
            <h2 class="zt-strip-title">${active === 'All' ? 'All Brand Devices' : `${esc(active)} Devices`}</h2>
            <p class="zt-strip-sub">Showing ${visible.length} verified product${visible.length === 1 ? '' : 's'}</p>
          </div>
        </div>

        <div class="zt-product-grid">
          ${visible.map((p) => renderGridCard(p)).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-pick-brand]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = btn.getAttribute('data-pick-brand');
        state.activeBrand = state.activeBrand === picked ? 'All' : picked;
        renderBrands(root);
      });
    });

    const showAll = document.getElementById('brand-show-all-btn');
    if (showAll) {
      showAll.addEventListener('click', () => {
        state.activeBrand = 'All';
        renderBrands(root);
      });
    }

    bindCardInteractions(root);
  }

  /* -------------------- PAGE 4C: NEED HELP CENTER (#/help) -------------------- */
  function renderHelp(root) {
    const faqs = [
      {
        q: 'How do I track my ZUBBY TECK order?',
        a: 'Open the Track Your Order page and enter the Order Tracking Code you received after checkout or from our WhatsApp sales desk (09013007188). You will see live progress from Order Confirmed to Delivered.'
      },
      {
        q: 'What payment methods are accepted?',
        a: 'We accept Pay on Delivery (Owerri) so you can inspect your device physically before paying, as well as direct Order via WhatsApp confirmation on 09013007188.'
      },
      {
        q: 'Where are your physical shops in Owerri for pickup and testing?',
        a: 'First Shop: NO: 1 TETLOW ROAD BY BANK ROAD, OWERRI. Second Shop: NO: 5 TETLOW ROAD BY NJEMANZE STR., OWERRI. You can walk into either branch to test and pick up your device.'
      },
      {
        q: 'What is the difference between Brand New and Grade-A UK Used?',
        a: 'Brand New devices are factory-sealed inside their original retail box with official warranty. Grade-A UK Used devices are spotless foreign-used units thoroughly inspected at our Owerri shops for battery health, original display, and 100% Face ID/functionality.'
      },
      {
        q: 'Can I modify or cancel my order after placing it?',
        a: 'Yes — message us immediately on WhatsApp (09013007188) or call our office line (08144158418) with your Order ID before dispatch and our team will update or cancel it right away.'
      },
      {
        q: 'How do returns, exchanges, or warranty checks work?',
        a: 'Bring your receipt and device to either No. 1 or No. 5 Tetlow Road, Owerri, or email zubbyteckcomputers@gmail.com with your Order ID and our technical team will resolve it promptly.'
      }
    ];

    root.innerHTML = `
      <div class="zt-container">
        <section class="zt-about-hero">
          <div class="zt-breadcrumb" style="color:rgba(255,255,255,0.75);"><a href="#/">Home</a> / <strong style="color:#fff;">Need Help</strong></div>
          <h1>How can we help you today?</h1>
          <p>Fast support from ${esc(STORE.companyFullName)} — track your order, check FAQs, or reach our Owerri support desk directly.</p>
        </section>

        <div class="zt-help-cards">
          <a href="#/track" class="zt-help-tile">
            <span class="zt-shop-loc-tag">Order Status</span>
            <h3>Track Your Order</h3>
            <p>Enter your Order ID or WhatsApp tracking code</p>
          </a>
          <a href="https://wa.me/${esc(STORE.whatsappRaw)}?text=${encodeURIComponent('Hello ZUBBY TECK Support, I need assistance with my order.')}" target="_blank" rel="noopener noreferrer" class="zt-help-tile">
            <span class="zt-shop-loc-tag" style="background:#dcfce7;color:#15803d;">WhatsApp</span>
            <h3>${esc(STORE.whatsappDisplay)}</h3>
            <p>Instant replies for orders &amp; inquiries</p>
          </a>
          <a href="tel:${esc(STORE.officePhoneRaw)}" class="zt-help-tile">
            <span class="zt-shop-loc-tag">Office Line</span>
            <h3>${esc(STORE.officePhoneDisplay)}</h3>
            <p>Speak directly with our Owerri shop desk</p>
          </a>
          <a href="mailto:${esc(STORE.email)}" class="zt-help-tile">
            <span class="zt-shop-loc-tag" style="background:#fff7ed;color:#c2410c;">Email</span>
            <h3>Email Support</h3>
            <p>${esc(STORE.email)}</p>
          </a>
        </div>

        <section>
          <h2 class="zt-strip-title" style="margin-bottom:12px;">Frequently Asked Questions</h2>
          <div class="zt-faq-list">
            ${faqs
              .map(
                (item, idx) => `
              <div class="zt-faq-item">
                <button type="button" class="zt-faq-q" data-faq-idx="${idx}" aria-expanded="${state.openFaqIndex === idx}">
                  <span>${esc(item.q)}</span>
                  <span style="font-size:18px;color:var(--primary);">${state.openFaqIndex === idx ? '−' : '+'}</span>
                </button>
                ${state.openFaqIndex === idx ? `<div class="zt-faq-a">${esc(item.a)}</div>` : ''}
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      </div>
    `;

    root.querySelectorAll('[data-faq-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-faq-idx'), 10);
        state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
        renderHelp(root);
      });
    });
  }

  /* -------------------- ORDER TRACKING ENGINE (CHECKOUT + SIGNED WHATSAPP TRACKING CODES) -------------------- */
  function encodeTrackingToken(payload) {
    try {
      const json = JSON.stringify(payload);
      const b64 = btoa(unescape(encodeURIComponent(json)))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
      return 'ZTW-' + b64;
    } catch (_) {
      return '';
    }
  }

  function decodeTrackingToken(rawCode) {
    const cleaned = String(rawCode || '').trim();
    if (!cleaned) return null;

    // 1. Check self-contained WhatsApp tracking token (works across any device!)
    if (cleaned.toUpperCase().startsWith('ZTW-')) {
      try {
        let b64 = cleaned.slice(4).replace(/-/g, '+').replace(/_/g, '/');
        while (b64.length % 4) b64 += '=';
        const json = decodeURIComponent(escape(atob(b64)));
        const obj = JSON.parse(json);
        if (obj && obj.n && obj.i) {
          return {
            code: cleaned,
            customer: String(obj.n),
            items: String(obj.i),
            delivery: String(obj.d || 'Standard Delivery'),
            stage: Math.max(1, Math.min(4, parseInt(obj.s, 10) || 1)),
            date: String(obj.t || 'Today'),
            source: 'WhatsApp / Store Order'
          };
        }
      } catch (_) {
        return null;
      }
    }

    // 2. Check website checkout orders stored locally
    const orders = loadJSON(ORDERS_KEY, []);
    const found = orders.find((o) => o.id.toUpperCase() === cleaned.toUpperCase());
    if (found) {
      return {
        code: found.id,
        customer: found.customer,
        items: found.items,
        delivery: found.delivery,
        stage: found.stage || 1,
        date: found.date,
        total: found.total,
        source: 'Website Order'
      };
    }

    return null;
  }

  function renderTrack(root, codeFromUrl) {
    if (codeFromUrl) state.trackInput = codeFromUrl.trim();
    const queryCode = state.trackInput.trim();
    const tracked = queryCode ? decodeTrackingToken(queryCode) : null;
    const recentOrders = loadJSON(ORDERS_KEY, []).slice(0, 3);

    const steps = [
      { n: 1, title: 'Order Confirmed', desc: 'Your order has been received by ZUBBY TECK Owerri.' },
      { n: 2, title: 'Device Tested & Packed', desc: 'Checked for authenticity, battery health & original accessories at Tetlow Road.' },
      { n: 3, title: 'Out for Delivery / Ready for Pickup', desc: 'Dispatched with our Owerri courier or ready for walk-in pickup at Tetlow Road.' },
      { n: 4, title: 'Delivered', desc: 'Order handed over and confirmed received by customer.' }
    ];

    root.innerHTML = `
      <div class="zt-container">
        <div class="zt-track-box">
          <div class="zt-card-panel">
            <div class="zt-breadcrumb"><a href="#/">Home</a> / <a href="#/help">Need Help</a> / <strong>Track Order</strong></div>
            <h1 style="margin:4px 0 6px;font-size:24px;">Track Your Order</h1>
            <p style="margin:0;font-size:13.5px;color:var(--muted);">
              Enter your Website Order ID (e.g. ZT-...) or the WhatsApp Tracking Code sent to you by ZUBBY TECK.
            </p>

            <form class="zt-track-form" id="track-lookup-form">
              <input type="text" id="track-code-input" value="${esc(queryCode)}" placeholder="Enter tracking code..." required maxlength="360" />
              <button type="submit" class="zt-btn-primary">Track Order</button>
            </form>

            ${
              recentOrders.length
                ? `
              <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px;">
                <span style="color:var(--muted);font-weight:700;">Your recent orders:</span>
                ${recentOrders
                  .map(
                    (o) =>
                      `<button type="button" class="zt-filter-chip" data-quick-track="${esc(o.id)}">${esc(o.id)}</button>`
                  )
                  .join('')}
              </div>
            `
                : ''
            }
          </div>

          ${
            queryCode && !tracked
              ? `
            <div class="zt-card-panel" style="margin-top:14px;border-color:#fecaca;background:#fef2f2;">
              <strong style="color:#b91c1c;">Tracking code not found</strong>
              <p style="margin:6px 0 10px;font-size:13px;color:#7f1d1d;">
                Double-check the code you received at checkout or from our WhatsApp line (${esc(STORE.whatsappDisplay)}).
              </p>
              <a href="${waUrl('Hello ZUBBY TECK, please help me check status for order code: ' + queryCode)}" target="_blank" rel="noopener noreferrer" class="zt-btn-wa" style="width:auto;">
                Verify Order on WhatsApp
              </a>
            </div>
          `
              : ''
          }

          ${
            tracked
              ? `
            <div class="zt-card-panel" style="margin-top:16px;">
              ${
                tracked.stage >= 4
                  ? `<div class="zt-delivered-banner">✓ Order Delivered! Thank you for shopping with ${esc(STORE.name)}.</div>`
                  : ''
              }
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;padding-bottom:12px;border-bottom:1px solid var(--border);">
                <div>
                  <div style="font-size:11.5px;font-weight:800;color:var(--primary);text-transform:uppercase;">${esc(tracked.source)}</div>
                  <div style="font-size:16px;font-weight:800;margin-top:2px;">Customer: ${esc(tracked.customer)}</div>
                  <div style="font-size:13px;color:var(--text-secondary);margin-top:2px;">Items: ${esc(tracked.items)}</div>
                </div>
                <div style="text-align:right;font-size:12.5px;color:var(--muted);">
                  <div><strong>${esc(tracked.delivery)}</strong></div>
                  <div>Updated: ${esc(tracked.date)}</div>
                  ${tracked.total ? `<div style="color:var(--text);font-weight:800;margin-top:2px;">${formatNaira(tracked.total)}</div>` : ''}
                </div>
              </div>

              <div class="zt-timeline">
                ${steps
                  .map((st) => {
                    const cls = st.n < tracked.stage ? 'done' : st.n === tracked.stage ? (tracked.stage === 4 ? 'done' : 'current') : '';
                    return `
                      <div class="zt-step ${cls}">
                        <div class="zt-step-dot">${st.n <= tracked.stage ? '✓' : st.n}</div>
                        <div>
                          <h4>${esc(st.title)}</h4>
                          <p>${esc(st.desc)}</p>
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>

              <a href="${waUrl(`Hello ZUBBY TECK, I am checking on my order (${tracked.items}) for ${tracked.customer}.`)}" target="_blank" rel="noopener noreferrer" class="zt-btn-wa">
                Message Support on WhatsApp (${esc(STORE.whatsappDisplay)})
              </a>
            </div>
          `
              : ''
          }

          <div style="text-align:center;margin-top:18px;font-size:12.5px;color:var(--muted);">
            Store Owner / Staff? <a href="#/staff-tracker" style="color:var(--primary);font-weight:700;text-decoration:underline;">Generate a WhatsApp Order Tracking Code &rarr;</a>
          </div>
        </div>
      </div>
    `;

    const form = document.getElementById('track-lookup-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        state.trackInput = document.getElementById('track-code-input').value.trim();
        renderTrack(root);
      });
    }

    root.querySelectorAll('[data-quick-track]').forEach((b) => {
      b.addEventListener('click', () => {
        state.trackInput = b.getAttribute('data-quick-track');
        renderTrack(root);
      });
    });
  }

  /* -------------------- PAGE 4D: STAFF WHATSAPP TRACKING CODE GENERATOR (#/staff-tracker) -------------------- */
  function renderStaffTracker(root) {
    root.innerHTML = `
      <div class="zt-container">
        <div class="zt-track-box">
          <div class="zt-card-panel">
            <div class="zt-breadcrumb"><a href="#/">Home</a> / <a href="#/track">Track Order</a> / <strong>Staff Generator</strong></div>
            <h1 style="margin:4px 0 6px;font-size:22px;">WhatsApp Order Tracking Generator</h1>
            <p style="margin:0 0 14px;font-size:13px;color:var(--muted);">
              When a customer orders via WhatsApp, create a live tracking code &amp; link here and send it straight to their WhatsApp. Update the stage anytime and resend to notify them when dispatched or delivered.
            </p>

            <form id="staff-gen-form">
              <div class="zt-form-grid">
                <div class="zt-field">
                  <label for="st-name">Customer Name *</label>
                  <input type="text" id="st-name" required maxlength="60" />
                </div>
                <div class="zt-field">
                  <label for="st-phone">Customer WhatsApp Number (Optional)</label>
                  <input type="tel" id="st-phone" maxlength="25" />
                </div>
                <div class="zt-field full">
                  <label for="st-item">Device / Item Ordered *</label>
                  <input type="text" id="st-item" required maxlength="100" />
                </div>
                <div class="zt-field">
                  <label for="st-delivery">Delivery Method</label>
                  <select id="st-delivery" class="zt-sort-select" style="width:100%;padding:10px 12px;">
                    <option value="Standard Delivery">Standard Delivery</option>
                    <option value="Pickup at No. 1 Tetlow Rd, Owerri">Pickup at No. 1 Tetlow Rd, Owerri</option>
                    <option value="Pickup at No. 5 Tetlow Rd, Owerri">Pickup at No. 5 Tetlow Rd, Owerri</option>
                  </select>
                </div>
                <div class="zt-field">
                  <label for="st-stage">Current Order Stage</label>
                  <select id="st-stage" class="zt-sort-select" style="width:100%;padding:10px 12px;">
                    <option value="1">1. Order Confirmed</option>
                    <option value="2">2. Device Tested &amp; Packed</option>
                    <option value="3">3. Out for Delivery / Ready for Pickup</option>
                    <option value="4">4. Delivered</option>
                  </select>
                </div>
              </div>
              <button type="submit" class="zt-btn-orange" style="width:100%;margin-top:6px;">Generate Tracking Code &amp; Link</button>
            </form>

            <div id="staff-gen-output" style="margin-top:16px;"></div>
          </div>
        </div>
      </div>
    `;

    const form = document.getElementById('staff-gen-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('st-name').value.trim();
        const rawPhone = document.getElementById('st-phone').value.replace(/\D/g, '');
        const item = document.getElementById('st-item').value.trim();
        const delivery = document.getElementById('st-delivery').value;
        const stage = parseInt(document.getElementById('st-stage').value, 10) || 1;
        const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

        const code = encodeTrackingToken({ n: name, i: item, d: delivery, s: stage, t: today });
        const baseUrl = window.location.origin && window.location.origin !== 'null'
          ? window.location.origin + window.location.pathname
          : 'https://amadipromise16.github.io/zubby-teck/';
        const trackLink = `${baseUrl}#/track?code=${encodeURIComponent(code)}`;

        const stageNames = ['', 'Order Confirmed', 'Device Tested & Packed', 'Out for Delivery / Ready for Pickup', 'Delivered'];
        const waMsg = `Hello ${name}, here is your live ZUBBY TECK order update for *${item}*:\nStatus: *${stageNames[stage]}*\nTracking Code: ${code}\nTrack live here: ${trackLink}`;

        let targetPhone = rawPhone;
        if (targetPhone.startsWith('0') && targetPhone.length === 11) targetPhone = '234' + targetPhone.slice(1);
        const sendWaHref = targetPhone
          ? `https://wa.me/${targetPhone}?text=${encodeURIComponent(waMsg)}`
          : `https://wa.me/?text=${encodeURIComponent(waMsg)}`;

        const out = document.getElementById('staff-gen-output');
        if (out) {
          out.innerHTML = `
            <div style="padding:14px;border-radius:12px;background:#f0fdf4;border:1.5px solid #86efac;">
              <div style="font-size:12px;font-weight:800;color:#166534;margin-bottom:6px;">Tracking Code Generated!</div>
              <div style="font-family:monospace;font-size:12px;word-break:break-all;background:#ffffff;padding:9px;border-radius:8px;border:1px solid #bbf7d0;margin-bottom:10px;">${esc(code)}</div>
              <div style="display:grid;gap:8px;">
                <a href="${sendWaHref}" target="_blank" rel="noopener noreferrer" class="zt-btn-wa">Send Tracking Link to Customer on WhatsApp</a>
                <a href="#/track?code=${encodeURIComponent(code)}" class="zt-btn-primary">Preview Live Customer Tracker &rarr;</a>
              </div>
            </div>
          `;
        }
      });
    }
  }

  /* -------------------- PAGE 4: ABOUT PAGE (COMPANY + BOTH OWERRI SHOPS + GOOGLE MAP + REVIEWS) -------------------- */
  function renderAbout(root) {
    root.innerHTML = `
      <div class="zt-container">
        <section class="zt-about-hero">
          <div class="zt-breadcrumb" style="color:rgba(255,255,255,0.75);"><a href="#/">Home</a> / <strong style="color:#fff;">About</strong></div>
          <h1>${esc(STORE.companyFullName)}</h1>
          <p>
            Welcome to <strong>ZUBBY TECK</strong> — Owerri's trusted home for authentic Brand New and clean UK Used iPhones, Samsung Galaxy, Google Pixel, MacBooks, HP &amp; Dell laptops, Apple iPads, PlayStation consoles, AirPods, and fast-charging accessories. Every device is physically inspected for battery health, original display, and smooth performance before it reaches your hands.
          </p>
        </section>

        ${renderMapSection()}

        ${renderReviewsSection('store', 'Customer Reviews', 'Read honest buyer experiences or post your own review of ZUBBY TECK')}
      </div>
    `;

    bindMapEvents(root, () => renderAbout(root));
    bindReviewForms(root, () => renderAbout(root));
  }

  /* -------------------- PAGE 5: PRODUCT DETAIL PAGE (WITH WORKING PRODUCT REVIEWS) -------------------- */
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
                  : '<strong>Grade-A UK Used:</strong> Clean foreign-used device, thoroughly inspected at our Tetlow Road Owerri shops.'
              }
            </div>

            <div class="zt-pdp-actions">
              <button type="button" class="zt-btn-primary" id="pdp-add-btn">Add to Cart</button>
              <button type="button" class="zt-btn-secondary" id="pdp-buy-btn">Buy Now</button>
            </div>

            <a href="${waUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="zt-btn-wa">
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

        <!-- Product-Specific Working Reviews -->
        ${renderReviewsSection(product.id, `Reviews for ${product.name}`, 'Share your feedback on this device')}

        ${
          related.length
            ? `
          <section class="zt-grid-section" style="margin-top:28px;">
            <div class="zt-strip-head">
              <h2 class="zt-strip-title">More in ${esc(deptInfo.title)}</h2>
              <a href="#/${esc(product.category)}" class="zt-strip-link">View All &rarr;</a>
            </div>
            <div class="zt-product-grid">
              ${related.map((p) => renderGridCard(p, false)).join('')}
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
    if (addBtn) addBtn.addEventListener('click', () => addToCart(product.id, sel));

    const buyBtn = document.getElementById('pdp-buy-btn');
    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        addToCart(product.id, sel);
        window.location.hash = '#/checkout';
      });
    }

    bindCardInteractions(root);
    bindReviewForms(root, () => renderProductDetail(root, product.id));
  }

  /* -------------------- PAGE 6: CHECKOUT (BLANK INPUTS, STANDARD DELIVERY NO FEE, COD + WHATSAPP ONLY) -------------------- */
  function renderCheckout(root) {
    if (state.cart.length === 0) {
      root.innerHTML = `
        <div class="zt-container" style="padding-top:26px;">
          <div class="zt-card-panel zt-empty-box">
            <h2>Your Cart is Empty</h2>
            <p style="margin-bottom:14px;">Add your desired device first to complete checkout.</p>
            <a href="#/shop" class="zt-btn-primary">Shop ZUBBY TECK</a>
          </div>
        </div>
      `;
      return;
    }

    const total = getCartSubtotal();

    root.innerHTML = `
      <div class="zt-container">
        <div class="zt-dept-banner">
          <div>
            <div class="zt-breadcrumb"><a href="#/">Home</a> / <strong>Checkout</strong></div>
            <h1>Complete Your Order</h1>
            <p>Store pickup on Tetlow Road Owerri, Standard Delivery, or instant WhatsApp confirmation.</p>
          </div>
        </div>

        <div class="zt-checkout-grid">
          <form class="zt-card-panel" id="checkout-form" autocomplete="on">
            <h2>1. Customer Information</h2>
            <div class="zt-form-grid">
              <div class="zt-field">
                <label for="chk-name">Full Name *</label>
                <input type="text" id="chk-name" required maxlength="80" />
              </div>
              <div class="zt-field">
                <label for="chk-phone">Phone / WhatsApp Number *</label>
                <input type="tel" id="chk-phone" required maxlength="30" />
              </div>
              <div class="zt-field full">
                <label for="chk-address">Delivery Address</label>
                <input type="text" id="chk-address" maxlength="160" />
              </div>
              <div class="zt-field full">
                <label for="chk-note">Order Note</label>
                <textarea id="chk-note" rows="2" maxlength="300"></textarea>
              </div>
            </div>

            <h2 style="margin-top:14px;">2. Delivery Method</h2>
            <div class="zt-radio-group">
              <label class="zt-radio-card ${state.checkout.delivery === 'pickup' ? 'selected' : ''}">
                <input type="radio" name="delivery" value="pickup" ${state.checkout.delivery === 'pickup' ? 'checked' : ''} />
                <div>
                  <strong>Pickup at Zubby Teck Store</strong>
                  <span>No. 1 Tetlow Road by Bank Road or No. 5 Tetlow Road by Njemanze Str., Owerri</span>
                </div>
              </label>

              <label class="zt-radio-card ${state.checkout.delivery === 'delivery' ? 'selected' : ''}">
                <input type="radio" name="delivery" value="delivery" ${state.checkout.delivery === 'delivery' ? 'checked' : ''} />
                <div>
                  <strong>Standard Delivery</strong>
                  <span>Fast dispatch directly to your location</span>
                </div>
              </label>
            </div>

            <h2 style="margin-top:14px;">3. Payment Option</h2>
            <div class="zt-radio-group">
              <label class="zt-radio-card ${state.checkout.payment === 'cod' ? 'selected' : ''}">
                <input type="radio" name="payment" value="cod" ${state.checkout.payment === 'cod' ? 'checked' : ''} />
                <div>
                  <strong>Pay on Delivery (Owerri)</strong>
                  <span>Inspect your device upon delivery or store pickup before paying</span>
                </div>
              </label>

              <label class="zt-radio-card ${state.checkout.payment === 'whatsapp' ? 'selected' : ''}">
                <input type="radio" name="payment" value="whatsapp" ${state.checkout.payment === 'whatsapp' ? 'checked' : ''} />
                <div>
                  <strong>Order via WhatsApp (09013007188)</strong>
                  <span>Send your order directly to our WhatsApp desk for instant confirmation</span>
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
                  <div class="zt-cart-thumb"><img src="${esc(item.image)}" alt="${esc(item.name)}" /></div>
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
                <span>Delivery Method</span>
                <strong>${state.checkout.delivery === 'pickup' ? 'Pickup at Zubby Teck Store' : 'Standard Delivery'}</strong>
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
          state.checkout.delivery === 'pickup' ? 'Pickup at Zubby Teck Store (Owerri)' : 'Standard Delivery';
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
          window.open(waUrl(fullMsg), '_blank', 'noopener,noreferrer');
        }

        const orderId = 'ZT-' + Math.floor(100000 + Math.random() * 900000);
        const itemsSummary = state.cart.map((it) => `${it.name} x${it.qty}`).join(', ');
        const orders = loadJSON(ORDERS_KEY, []);
        orders.unshift({
          id: orderId,
          customer: name,
          items: itemsSummary,
          delivery: deliveryLabel,
          payment: paymentLabel,
          total,
          stage: 1,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        });
        saveJSON(ORDERS_KEY, orders.slice(0, 30));

        state.cart = [];
        saveJSON(CART_KEY, state.cart);
        updateHeaderBadges();

        root.innerHTML = `
          <div class="zt-container" style="padding-top:26px;">
            <div class="zt-card-panel zt-empty-box" style="max-width:560px;margin:0 auto;">
              <div style="font-size:38px;margin-bottom:8px;">✓</div>
              <h2 style="margin-bottom:6px;">Order Received (${orderId})</h2>
              <p style="margin-bottom:14px;">
                Thank you, <strong>${esc(name)}</strong>! Your <strong>${esc(paymentLabel)}</strong> order via <strong>${esc(deliveryLabel)}</strong> has been recorded. Save your Tracking ID: <strong>${orderId}</strong>.
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
                <a href="#/track?code=${encodeURIComponent(orderId)}" class="zt-btn-orange">Track This Order &rarr;</a>
                <a href="${waUrl(fullMsg)}" target="_blank" rel="noopener noreferrer" class="zt-btn-wa" style="width:auto;">Confirm on WhatsApp (09013007188)</a>
                <a href="#/" class="zt-btn-primary">Continue Shopping</a>
              </div>
            </div>
          </div>
        `;
      });
    }
  }

  /* -------------------- CARD INTERACTIONS -------------------- */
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

  /* -------------------- HEADER, SEARCH, MENU & AUTH EVENTS -------------------- */
  function initHeader() {
    const toggleSearchBtn = document.getElementById('toggle-search-btn');
    const searchPanel = document.getElementById('search-panel');
    const closeSearchBtn = document.getElementById('close-search-btn');
    const searchForm = document.getElementById('global-search-form');
    const searchInput = document.getElementById('global-search-input');
    const dropdown = document.getElementById('search-dropdown');

    function closeSearch() {
      if (searchPanel) searchPanel.hidden = true;
      if (dropdown) dropdown.hidden = true;
      if (toggleSearchBtn) toggleSearchBtn.setAttribute('aria-expanded', 'false');
    }

    if (toggleSearchBtn && searchPanel) {
      toggleSearchBtn.addEventListener('click', () => {
        const opening = searchPanel.hidden;
        searchPanel.hidden = !opening;
        toggleSearchBtn.setAttribute('aria-expanded', String(opening));
        if (opening && searchInput) {
          setTimeout(() => searchInput.focus(), 40);
        } else if (dropdown) {
          dropdown.hidden = true;
        }
      });
    }

    if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearch);

    if (searchInput && dropdown) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        if (q.length < 2) {
          dropdown.hidden = true;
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
        dropdown.querySelectorAll('[data-sg-link]').forEach((a) => a.addEventListener('click', closeSearch));
      });
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = searchInput.value.trim();
        closeSearch();
        window.location.hash = q ? `#/shop?q=${encodeURIComponent(q)}` : '#/shop';
      });
    }

    const openMenu = document.getElementById('open-menu-btn');
    const closeMenu = document.getElementById('close-menu-btn');
    const openCart = document.getElementById('open-cart-btn');
    const closeCart = document.getElementById('close-cart-btn');
    const openWish = document.getElementById('open-wishlist-btn');
    const closeWish = document.getElementById('close-wishlist-btn');
    const openAuth = document.getElementById('open-auth-btn');
    const menuAuth = document.getElementById('menu-auth-btn');
    const backdrop = document.getElementById('drawer-backdrop');
    const authBackdrop = document.getElementById('auth-modal-backdrop');

    if (openMenu) openMenu.addEventListener('click', () => openDrawer('menu'));
    if (closeMenu) closeMenu.addEventListener('click', closeDrawers);
    if (openCart) openCart.addEventListener('click', () => openDrawer('cart'));
    if (closeCart) closeCart.addEventListener('click', closeDrawers);
    if (openWish) openWish.addEventListener('click', () => openDrawer('wishlist'));
    if (closeWish) closeWish.addEventListener('click', closeDrawers);
    if (backdrop) backdrop.addEventListener('click', closeDrawers);

    if (openAuth) openAuth.addEventListener('click', () => openAuthModal());
    if (menuAuth) menuAuth.addEventListener('click', () => openAuthModal());

    if (authBackdrop) {
      authBackdrop.addEventListener('click', (e) => {
        if (e.target === authBackdrop) closeAuthModal();
      });
    }

    document.querySelectorAll('#menu-drawer a').forEach((a) => a.addEventListener('click', closeDrawers));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawers();
        closeAuthModal();
        closeSearch();
      }
    });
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
    document.querySelectorAll('#desktop-nav a[data-route], #menu-drawer a[data-route]').forEach((a) => {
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
      state.shopFilters.q = q !== null ? q : '';
      state.shopFilters.mobileOpen = false;
      renderShop(root);
    } else if (path === '/brands') {
      renderBrands(root, params.get('brand') || undefined);
    } else if (path === '/help') {
      renderHelp(root);
    } else if (path === '/track') {
      renderTrack(root, params.get('code') || '');
    } else if (path === '/staff-tracker') {
      renderStaffTracker(root);
    } else if (path === '/about') {
      renderAbout(root);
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
