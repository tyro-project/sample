/**
 * js/handlers/scroll.js
 * Scroll progress bar and scroll-to-top button.
 */
const ScrollHandler = {
  progressBar: null,
  scrollBtn:   null,

  init() {
    this.progressBar = document.getElementById('scroll-progress');
    this.scrollBtn   = document.getElementById('scroll-top-btn');

    window.addEventListener('scroll', throttle(() => this.onScroll(), 50), { passive: true });
    this.scrollBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  },

  onScroll() {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (this.progressBar) this.progressBar.style.width = pct + '%';

    if (this.scrollBtn) {
      scrollTop > 400 ? this.scrollBtn.removeAttribute('hidden')
                      : this.scrollBtn.setAttribute('hidden', '');
    }
  }
};

window.ScrollHandler = ScrollHandler;
