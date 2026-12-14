/**
 * ZUBBY TECK — Automatic Visit/Revisit Theme Engine
 *
 * Behavior:
 * - First visit ever: Light Theme (Crisp White)
 * - Leaving the site / closing browser / switching away on phone & returning:
 *   Automatically alternates White -> Black -> White -> Black on every return!
 * - Zero manual toggle required; dispatches 'zubby:themechange' so the 3D Hero
 *   lighting and backdrop adapt instantaneously alongside the UI.
 */

(function initZubbyAutoTheme() {
  const STORAGE_KEY = 'zubby_teck_theme_mode';
  const VISIT_COUNT_KEY = 'zubby_teck_visit_count';

  function getStoredTheme() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (_) {
      return null;
    }
  }

  function saveTheme(theme, incrementVisit) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
      if (incrementVisit) {
        const count = parseInt(window.localStorage.getItem(VISIT_COUNT_KEY) || '0', 10) + 1;
        window.localStorage.setItem(VISIT_COUNT_KEY, String(count));
      }
    } catch (_) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function applyTheme(theme, announce = false) {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#07080a' : '#ffffff');
    }

    window.__ZUBBY_THEME__ = theme;

    window.dispatchEvent(
      new CustomEvent('zubby:themechange', {
        detail: { theme, announce }
      })
    );
  }

  // Determine theme on initial load (already pre-booted by inline head script if present)
  let currentTheme = window.__ZUBBY_BOOT_THEME__;

  if (!currentTheme) {
    const stored = getStoredTheme();
    if (!stored) {
      // First time opening the site -> White (Light)
      currentTheme = 'light';
    } else {
      // Returning visit -> Flip White <-> Black automatically
      currentTheme = stored === 'light' ? 'dark' : 'light';
    }
    saveTheme(currentTheme, true);
  }

  applyTheme(currentTheme, false);

  // Track leaving the site / switching apps on mobile or changing tabs
  let leftTimestamp = null;
  let lastFlipTime = Date.now();

  function flipOnReturn() {
    const now = Date.now();
    // Guard against duplicate browser events firing within 300ms
    if (now - lastFlipTime < 300) return;
    lastFlipTime = now;

    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
    currentTheme = nextTheme;
    saveTheme(nextTheme, true);
    applyTheme(nextTheme, true);
  }

  // Fires reliably when user leaves Chrome/Safari on mobile (home screen / app switch / tab switch) and returns
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      leftTimestamp = Date.now();
    } else if (document.visibilityState === 'visible' && leftTimestamp !== null) {
      const awayMs = Date.now() - leftTimestamp;
      leftTimestamp = null;
      if (awayMs >= 250) {
        flipOnReturn();
      }
    }
  });

  // Fires when restored from mobile browser Back-Forward Cache (bfcache)
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      flipOnReturn();
    }
  });

  // Expose lightweight debug / helper API on window
  window.ZubbyTheme = {
    getCurrent: () => currentTheme,
    getVisitCount: () => {
      try {
        return parseInt(window.localStorage.getItem(VISIT_COUNT_KEY) || '1', 10);
      } catch (_) {
        return 1;
      }
    }
  };
})();
