/**
 * js/components/toast.js
 * Displays temporary toast notification messages.
 */
const Toast = {
  container: null,
  ICONS: { success:'✅', error:'❌', info:'ℹ️', warning:'⚠️' },

  init() {
    this.container = document.getElementById('toast-container');
  },

  show(message, type = 'info', duration = 4000) {
    if (!this.container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
      <span class="toast__icon" aria-hidden="true">${this.ICONS[type] || this.ICONS.info}</span>
      <span class="toast__message">${escapeHTML(message)}</span>
      <button class="toast__close" aria-label="Dismiss notification">✕</button>
    `;

    toast.querySelector('.toast__close').addEventListener('click', () => this.dismiss(toast));
    this.container.appendChild(toast);
    setTimeout(() => this.dismiss(toast), duration);
  },

  dismiss(toast) {
    toast.classList.add('hide');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    setTimeout(() => toast.remove(), 400);
  }
};

window.Toast = Toast;
