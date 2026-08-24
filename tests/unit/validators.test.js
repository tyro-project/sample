/**
 * tests/unit/validators.test.js
 * Unit tests for form-validator utilities.
 * Run with: npx jest tests/unit/validators.test.js
 */

// Mock window for Node environment
global.Validators = {
  required: v => v.trim() !== '' || 'This field is required.',
  email:    v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
  minLen:   n => v => v.trim().length >= n || `Must be at least ${n} characters.`,
  maxLen:   n => v => v.trim().length <= n || `Must be no more than ${n} characters.`,
  noHtml:   v => !/<[^>]*>/.test(v) || 'HTML tags are not allowed.',
};

function validateField(value, rules) {
  for (const rule of rules) {
    const result = rule(value);
    if (result !== true) return result;
  }
  return null;
}

// ── required ────────────────────────────────────────────────
test('required: empty string fails', () => {
  expect(validateField('', [Validators.required])).toBe('This field is required.');
});
test('required: whitespace only fails', () => {
  expect(validateField('   ', [Validators.required])).toBe('This field is required.');
});
test('required: non-empty string passes', () => {
  expect(validateField('hello', [Validators.required])).toBeNull();
});

// ── email ────────────────────────────────────────────────────
test('email: valid address passes', () => {
  expect(validateField('user@example.com', [Validators.email])).toBeNull();
});
test('email: missing @ fails', () => {
  expect(validateField('userexample.com', [Validators.email])).toBe('Enter a valid email address.');
});
test('email: missing TLD fails', () => {
  expect(validateField('user@example', [Validators.email])).toBe('Enter a valid email address.');
});

// ── minLen ───────────────────────────────────────────────────
test('minLen(5): "hi" fails', () => {
  expect(validateField('hi', [Validators.minLen(5)])).toBe('Must be at least 5 characters.');
});
test('minLen(5): "hello" passes', () => {
  expect(validateField('hello', [Validators.minLen(5)])).toBeNull();
});

// ── noHtml ───────────────────────────────────────────────────
test('noHtml: script tag fails', () => {
  expect(validateField('<script>alert(1)</script>', [Validators.noHtml])).toBe('HTML tags are not allowed.');
});
test('noHtml: plain text passes', () => {
  expect(validateField('Hello World', [Validators.noHtml])).toBeNull();
});
