/**
 * js/utils/fetcher.js
 * Thin fetch wrapper with error handling and JSON parsing.
 */
async function fetcher(url, options = {}) {
  const defaults = {
    headers: { 'Content-Type': 'application/json' },
    ...options
  };
  const res = await fetch(url, defaults);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  return res.json();
}

async function post(url, data) {
  return fetcher(url, {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

window.fetcher = fetcher;
window.post    = post;
