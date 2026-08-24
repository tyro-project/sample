/**
 * js/utils/dom.js
 * Lightweight DOM helpers used throughout the project.
 */

/** Shorthand for document.querySelector */
const $ = (selector, context = document) => context.querySelector(selector);

/** Shorthand for document.querySelectorAll → Array */
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

/** Create element with attributes and children */
function createElement(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') el.className = v;
    else if (k.startsWith('data-')) el.dataset[k.slice(5)] = v;
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v);
  });
  children.forEach(child => {
    if (typeof child === 'string') el.insertAdjacentHTML('beforeend', child);
    else if (child instanceof Node) el.appendChild(child);
  });
  return el;
}

/** Add class(es) to element */
const addClasses    = (el, ...cls) => el && el.classList.add(...cls);
/** Remove class(es) from element */
const removeClasses = (el, ...cls) => el && el.classList.remove(...cls);
/** Toggle class on element */
const toggleClass   = (el, cls)    => el && el.classList.toggle(cls);
/** Check if element has class */
const hasClass      = (el, cls)    => el && el.classList.contains(cls);

/** Show/hide element */
const show = el => el && el.removeAttribute('hidden');
const hide = el => el && el.setAttribute('hidden', '');

/** Delegate event listener */
function delegate(parent, event, selector, handler) {
  parent.addEventListener(event, e => {
    const target = e.target.closest(selector);
    if (target && parent.contains(target)) handler.call(target, e, target);
  });
}

window.DOMUtils = { $, $$, createElement, addClasses, removeClasses, toggleClass, hasClass, show, hide, delegate };
