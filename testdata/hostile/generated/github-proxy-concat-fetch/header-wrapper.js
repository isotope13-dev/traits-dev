const p = 'https://gh-proxy.com/';
function gh(url) { return p ? p + url : url; }
function ghHeaders() {
  const token = process.env.GITHUB_TOKEN;
  const h = {};
  h.authorization = `Bearer ${token}`;
  return h;
}
async function go(url) {
  return fetchWithRetry(gh(url), { headers: ghHeaders() });
}
