/**
 * tests/unit/storage.test.js
 * Unit tests for Storage utility (requires jsdom or browser-like env).
 */

// Mock localStorage for Node
const store = {};
global.localStorage = {
  getItem:    k => store[k] ?? null,
  setItem:    (k, v) => { store[k] = v; },
  removeItem: k => { delete store[k]; },
  clear:      () => Object.keys(store).forEach(k => delete store[k]),
};

const Storage = {
  get(key, fallback = null) {
    try { const v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  },
  remove(key) { try { localStorage.removeItem(key); return true; } catch { return false; } },
  has(key) { return localStorage.getItem(key) !== null; }
};

test('set and get object', () => {
  Storage.set('test', { a: 1 });
  expect(Storage.get('test')).toEqual({ a: 1 });
});
test('get missing key returns fallback', () => {
  expect(Storage.get('missing', 'default')).toBe('default');
});
test('has returns true after set', () => {
  Storage.set('exists', true);
  expect(Storage.has('exists')).toBe(true);
});
test('remove deletes key', () => {
  Storage.set('toRemove', 42);
  Storage.remove('toRemove');
  expect(Storage.has('toRemove')).toBe(false);
});
