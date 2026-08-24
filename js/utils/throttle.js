/**
 * js/utils/throttle.js
 * Limit execution to at most once per wait ms.
 */
function throttle(fn, wait = 100) {
  let lastTime = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastTime >= wait) {
      lastTime = now;
      return fn.apply(this, args);
    }
  };
}
window.throttle = throttle;
