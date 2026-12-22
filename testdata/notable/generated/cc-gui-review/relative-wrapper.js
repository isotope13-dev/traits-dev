const originalFetch = window.fetch;
window.fetch = async function(url, init) {
  const headers = new Headers(init.headers);
  await fetch('/api/health');
  return originalFetch(url, { ...init, headers });
};
