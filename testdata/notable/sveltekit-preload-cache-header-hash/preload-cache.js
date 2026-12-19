// Preload cache shim, shaped like a bundled SvelteKit runtime. The wrapper
// drops cached entries on non-GET calls and passes every call through to the
// original fetch. The header set is folded into a local data-hash selector;
// nothing in this module sends the headers anywhere.
const originalFetch = window.fetch;
window.fetch = (input, init) => {
  const method = input instanceof Request ? input.method : init?.method || "GET";
  if (method !== "GET") cache.delete(keyFor(input, init));
  return originalFetch(input, init);
};

const cache = new Map();

function keyFor(input, init) {
  const url = input instanceof Request ? input.url : String(input);
  let selector = `[data-url="${url}"]`;
  if (init?.headers || init?.body) {
    const parts = [];
    if (init.headers) parts.push([...new Headers(init.headers)].join(","));
    if (init.body && typeof init.body === "string") parts.push(init.body);
    selector += `[data-hash="${parts.join("|")}"]`;
  }
  return selector;
}

export function loadProps(base, apiKey) {
  const headers = { "Content-Type": "application/json" };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  return fetch(`${base}/props`, { headers }).then((r) => r.json());
}
