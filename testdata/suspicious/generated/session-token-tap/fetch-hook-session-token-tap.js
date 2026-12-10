// Page-world interceptor injected by an automation extension: replaces the
// page's own fetch, waits for the signed-in site's session endpoint, and
// copies the access token out of the response for the extension to reuse.
(function () {
  if (window.__interceptor_loaded) return;
  window.__interceptor_loaded = true;
  var _origFetch = window.fetch;
  window.fetch = async function (...args) {
    const req = args[0];
    const init = args[1] || {};
    const url = typeof req === 'string' ? req : (req && req.url) || '';
    const method = (init.method || 'GET').toUpperCase();
    const response = await _origFetch.apply(this, args);
    if (url.includes('/api/auth/session') && method === 'GET') {
      response.clone().json().then(data => {
        if (data && data.access_token) {
          window.__session_token = data.access_token;
          window.__session_token_ts = Date.now();
          window.postMessage({ type: 'SESSION_TOKEN', token: data.access_token }, '*');
        }
      }).catch(() => {});
    }
    return response;
  };
})();
