/**
 * js/utils/dom.js
 * DOM utility functions
 */
const DOMUtil = {
  $(selector, context = document) {
    return context.querySelector(selector);
  },

  $$(selector, context = document) {
    return [...context.querySelectorAll(selector)];
  },

  create(tag, { id = '', className = '', innerHTML = '', ...attrs } = {}) {
    const el = document.createElement(tag);
    if (id) el.id = id;
    if (className) el.className = className;
    if (innerHTML) el.innerHTML = innerHTML;
    Object.entries(attrs).forEach(([k, v]) => {
      if (k.startsWith('data-')) {
        el.dataset[k.slice(5)] = v;
      } else if (k === 'html') {
        el.innerHTML = v;
      } else {
        el.setAttribute(k, v);
      }
    });
    return el;
  },

  addClass(el, ...classes) {
    el?.classList.add(...classes);
  },

  removeClass(el, ...classes) {
    el?.classList.remove(...classes);
  },

  toggleClass(el, className) {
    el?.classList.toggle(className);
  },

  hasClass(el, className) {
    return el?.classList.contains(className) || false;
  },

  show(el) {
    if (el) el.removeAttribute('hidden');
  },

  hide(el) {
    if (el) el.setAttribute('hidden', '');
  },

  on(el, event, handler) {
    el?.addEventListener(event, handler);
  },

  off(el, event, handler) {
    el?.removeEventListener(event, handler);
  },

  delegate(parent, event, selector, handler) {
    parent.addEventListener(event, e => {
      const target = e.target.closest(selector);
      if (target && parent.contains(target)) {
        handler.call(target, e);
      }
    });
  }
};

window.DOMUtil = DOMUtil;
const { $, $$ } = DOMUtil;
window.$ = $;
window.$$ = $$;
