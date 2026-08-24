/**
 * js/handlers/toast.js
 * Toast notification handler
 */
const ToastHandler = {
  show(message, type = 'info', duration = 3000) {
    const container = $('#toast-container');
    if (!container) return;

    const toast = DOMUtil.create('div', {
      className: `toast toast-${type}`,
      innerHTML: `
        <span class="toast-icon">${this.getIcon(type)}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" aria-label="Close">&times;</button>
      `
    });

    container.appendChild(toast);

    const closeBtn = $('.toast-close', toast);
    const remove = () => {
      DOMUtil.addClass(toast, 'hide');
      setTimeout(() => toast.remove(), 300);
    };

    closeBtn.addEventListener('click', remove);
    setTimeout(remove, duration);
  },

  getIcon(type) {
    const icons = {
      success: '✅',
      error: '❌',
      info: 'ℹ️',
      warning: '⚠️'
    };
    return icons[type] || 'ℹ️';
  }
};

window.ToastHandler = ToastHandler;
