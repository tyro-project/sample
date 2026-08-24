/**
 * js/animations/reveal.js
 * Triggers 'is-revealed' class when elements enter the viewport.
 */
function initRevealAnimations() {
  const elements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
  if (!elements.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    elements.forEach(el => el.classList.add('is-revealed'));
    return;
  }

  observeOnce([...elements], el => el.classList.add('is-revealed'));
}

window.initRevealAnimations = initRevealAnimations;
