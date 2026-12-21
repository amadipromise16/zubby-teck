/**
 * ZUBBY TECK — Permanent Light (White) Theme Controller
 * Locks the storefront permanently to crisp White mode per store preference.
 */

(function initZubbyLightTheme() {
  const root = document.documentElement;
  root.setAttribute('data-theme', 'light');
  root.classList.remove('dark');

  try {
    window.localStorage.setItem('zubby_teck_theme_mode', 'light');
  } catch (_) {}

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', '#ffffff');
  }

  window.__ZUBBY_THEME__ = 'light';
  window.ZubbyTheme = {
    getCurrent: () => 'light'
  };
})();
