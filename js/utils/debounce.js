/**
 * js/utils/debounce.js
 * Delay execution until after wait ms have elapsed since last call.
 */
function debounce(fn, wait = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}
window.debounce = debounce;
