/**
 * js/utils/observer.js
 * IntersectionObserver factory for scroll-based triggers.
 */
function createObserver(callback, options = {}) {
  const defaults = { root: null, rootMargin: '0px 0px -80px 0px', threshold: 0.15 };
  return new IntersectionObserver(callback, { ...defaults, ...options });
}

/**
 * Observe multiple elements; call callback once per element when visible.
 */
function observeOnce(elements, callback, options = {}) {
  const observer = createObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, options);
  elements.forEach(el => observer.observe(el));
  return observer;
}

window.createObserver = createObserver;
window.observeOnce   = observeOnce;
