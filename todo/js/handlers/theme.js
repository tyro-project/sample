/**
 * js/handlers/theme.js
 * Theme toggle handler
 */
const ThemeHandler = {
  init() {
    const saved = StorageUtil.getTheme();
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    this.setTheme(theme);

    const btn = $('#theme-toggle');
    btn?.addEventListener('click', () => this.toggle());
  },

  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    StorageUtil.setTheme(theme);
  },

  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
  }
};

window.ThemeHandler = ThemeHandler;
