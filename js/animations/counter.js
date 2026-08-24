/**
 * js/animations/counter.js
 * Animates number elements from 0 to their data-target value.
 */
function animateCounter(el, duration = 1800) {
  const target = parseInt(el.dataset.target, 10);
  if (isNaN(target)) return;
  const start = performance.now();
  const step = now => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out quad
    const eased = 1 - (1 - progress) ** 2;
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  observeOnce([...counters], el => animateCounter(el));
}

window.animateCounter = animateCounter;
window.initCounters   = initCounters;
