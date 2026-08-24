/**
 * js/handlers/modal.js
 * Modal management
 */
const ModalHandler = {
  currentModal: null,
  previousFocus: null,

  open(modalId) {
    const modal = $(`#${modalId}`);
    if (!modal) return;
    
    this.previousFocus = document.activeElement;
    modal.removeAttribute('hidden');
    modal.focus();

    const closeBtn = $('.modal-close', modal);
    const overlay = $('.modal-overlay', modal);
    
    closeBtn?.addEventListener('click', () => this.close(modalId));
    overlay?.addEventListener('click', () => this.close(modalId));
    
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') this.close(modalId);
    }, { once: true });

    this.currentModal = modalId;
  },

  close(modalId) {
    const modal = $(`#${modalId}`);
    if (modal) {
      modal.setAttribute('hidden', '');
      this.previousFocus?.focus?.();
    }
    this.currentModal = null;
  }
};

window.ModalHandler = ModalHandler;
