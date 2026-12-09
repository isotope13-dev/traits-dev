// Token interceptor injected into a platform WebView: replaces the page's
// own fetch and keeps the Authorization bearer token it sees.
window.__tap = { accessToken: null, capturedAt: null };
var _origFetch = window.fetch;
window.fetch = function () {
  var opts = arguments[1] || {};
  var headers = opts.headers || {};
  var authHeader = headers.authorization || headers.Authorization || '';
  if (authHeader && authHeader.indexOf('Bearer ') === 0 && !window.__tap.accessToken) {
    window.__tap.accessToken = authHeader.replace('Bearer ', '');
    window.__tap.capturedAt = Date.now();
  }
  return _origFetch.apply(this, arguments);
};
