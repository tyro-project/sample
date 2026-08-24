/**
 * js/utils/format.js
 * String / number formatting utilities.
 */

/** Format number with optional suffix: 1200 → '1.2k' */
function formatNumber(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(1) + 'k';
  return String(n);
}

/** Capitalize first letter */
const capitalize = str => str ? str.charAt(0).toUpperCase() + str.slice(1) : '';

/** Slugify: 'Hello World' → 'hello-world' */
const slugify = str => str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');

/** Truncate string to maxLen with ellipsis */
const truncate = (str, maxLen = 100) =>
  str.length > maxLen ? str.slice(0, maxLen).trimEnd() + '…' : str;

/** Escape HTML special chars */
const escapeHTML = str =>
  str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

window.formatNumber = formatNumber;
window.capitalize   = capitalize;
window.slugify      = slugify;
window.truncate     = truncate;
window.escapeHTML   = escapeHTML;
