/**
 * js/main.js
 * Application entry point — initialises all components once DOM is ready.
 */
document.addEventListener('DOMContentLoaded', () => {

  // ── Core Handlers ─────────────────────────────────────
  ThemeHandler.init();
  NavbarHandler.init();
  ScrollHandler.init();

  // ── Animations ────────────────────────────────────────
  initRevealAnimations();
  initCounters();

  const typewriterEl = document.getElementById('typewriter');
  if (typewriterEl) {
    new Typewriter(typewriterEl, [
      'Web Applications.',
      'Responsive UIs.',
      'REST APIs.',
      'Fast Experiences.',
      'Clean Code.',
    ]).start();
  }

  const particlesContainer = document.getElementById('particles');
  if (particlesContainer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new ParticleSystem(particlesContainer).start();
  }

  // ── Components ────────────────────────────────────────
  SkillsGrid.init();
  SkillsProgress.init();
  ProjectsGrid.init();
  ProjectModal.init();
  Timeline.init();
  Testimonials.init();
  ContactForm.init();
  Toast.init();

  // ── Footer Year ───────────────────────────────────────
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── Page Loader ───────────────────────────────────────
  const loader = document.getElementById('page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 300);
    });
    // Fallback: hide after 3s regardless
    setTimeout(() => loader.classList.add('hidden'), 3000);
  }
});
