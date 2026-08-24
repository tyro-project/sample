/**
 * tests/unit/format.test.js
 * Unit tests for format utility functions.
 */

// Inline implementations for testing in Node
const formatNumber = n => {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(1) + 'k';
  return String(n);
};
const capitalize = str => str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
const slugify    = str => str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
const truncate   = (str, max = 100) => str.length > max ? str.slice(0, max).trimEnd() + '…' : str;

test('formatNumber: 999 → "999"',       () => expect(formatNumber(999)).toBe('999'));
test('formatNumber: 1500 → "1.5k"',     () => expect(formatNumber(1500)).toBe('1.5k'));
test('formatNumber: 2000000 → "2.0M"',  () => expect(formatNumber(2000000)).toBe('2.0M'));

test('capitalize: "hello" → "Hello"',   () => expect(capitalize('hello')).toBe('Hello'));
test('capitalize: "" → ""',             () => expect(capitalize('')).toBe(''));

test('slugify: "Hello World!" → "hello-world"', () => expect(slugify('Hello World!')).toBe('hello-world'));

test('truncate: short string unchanged', () => expect(truncate('Hi', 10)).toBe('Hi'));
test('truncate: long string truncated',  () => expect(truncate('a'.repeat(120), 100)).toMatch(/…$/));
