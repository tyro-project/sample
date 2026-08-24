/**
 * js/handlers/theme.js
 * Dark / light mode toggle with localStorage persistence.
 */
const ThemeHandler = {
  STORAGE_KEY: 'portfolio-theme',

  init() {
    const saved  = Storage.get(this.STORAGE_KEY);
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    this.apply(saved || system);

    const btn = document.getElementById('theme-toggle');
    btn?.addEventListener('click', () => this.toggle());
  },

  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    Storage.set(this.STORAGE_KEY, theme);
  },

  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    this.apply(current === 'dark' ? 'light' : 'dark');
  }
};

window.ThemeHandler = ThemeHandler;
