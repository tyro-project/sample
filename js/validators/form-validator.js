/**
 * js/validators/form-validator.js
 * Client-side form validation rules and runner.
 */

const Validators = {
  required: value => value.trim() !== '' || 'This field is required.',
  email:    value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Enter a valid email address.',
  minLen: n => value => value.trim().length >= n || `Must be at least ${n} characters.`,
  maxLen: n => value => value.trim().length <= n || `Must be no more than ${n} characters.`,
  noHtml: value => !/<[^>]*>/.test(value) || 'HTML tags are not allowed.',
};

/**
 * Validate a single field against an array of rule functions.
 * Returns first error string or null.
 */
function validateField(value, rules) {
  for (const rule of rules) {
    const result = rule(value);
    if (result !== true) return result;
  }
  return null;
}

/**
 * Show or clear error for a form input.
 */
function showFieldError(input, errorEl, message) {
  if (message) {
    input.classList.add('error');
    if (errorEl) errorEl.textContent = message;
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.classList.remove('error');
    if (errorEl) errorEl.textContent = '';
    input.removeAttribute('aria-invalid');
  }
}

/**
 * Escape HTML characters to prevent XSS
 */
function escapeHTML(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}

window.Validators      = Validators;
window.validateField   = validateField;
window.showFieldError  = showFieldError;
window.escapeHTML      = escapeHTML;
