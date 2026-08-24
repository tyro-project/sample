/**
 * js/utils/storage.js
 * Safe localStorage wrapper with JSON support.
 */
const Storage = {
  get(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v !== null ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  },
  remove(key) {
    try { localStorage.removeItem(key); return true; }
    catch { return false; }
  },
  clear() {
    try { localStorage.clear(); return true; }
    catch { return false; }
  },
  has(key) {
    return localStorage.getItem(key) !== null;
  }
};

window.Storage = Storage;
