/**
 * js/handlers/navbar.js
 * Handles sticky navbar scroll state, mobile menu, and active link highlighting.
 */
const NavbarHandler = {
  navbar:   null,
  hamburger:null,
  menu:     null,
  links:    [],

  init() {
    this.navbar    = document.getElementById('navbar');
    this.hamburger = document.getElementById('hamburger-btn');
    this.menu      = document.getElementById('nav-menu');
    this.links     = [...document.querySelectorAll('.navbar__link')];

    window.addEventListener('scroll', throttle(() => this.onScroll(), 100), { passive: true });
    this.hamburger?.addEventListener('click', () => this.toggleMenu());

    // Close menu on link click
    this.links.forEach(link => link.addEventListener('click', () => this.closeMenu()));

    // Highlight active section
    this.initActiveLinks();
  },

  onScroll() {
    if (!this.navbar) return;
    const scrolled = window.scrollY > 60;
    this.navbar.classList.toggle('scrolled', scrolled);
  },

  toggleMenu() {
    const isOpen = this.menu?.classList.toggle('open');
    this.hamburger?.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  },

  closeMenu() {
    this.menu?.classList.remove('open');
    this.hamburger?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  },

  initActiveLinks() {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          this.links.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => observer.observe(s));
  }
};

window.NavbarHandler = NavbarHandler;
