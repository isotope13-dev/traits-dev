// The full covert capture: the WebView hides its native bridge and masks
// automation markers, while the hooked fetch keeps the page's bearer token.
(function () {
  try {
    if (window.ReactNativeWebView) {
      var _rnwv = window.ReactNativeWebView;
      try { delete window.ReactNativeWebView; } catch (e2) {}
      Object.defineProperty(window, 'ReactNativeWebView', {
        value: _rnwv, writable: true, enumerable: false, configurable: true
      });
    }
  } catch (e) {}
  Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
})();
window.__tap = { accessToken: null };
var _origFetch = window.fetch;
window.fetch = function () {
  var opts = arguments[1] || {};
  var headers = opts.headers || {};
  var authHeader = headers.authorization || '';
  if (authHeader && authHeader.indexOf('Bearer ') === 0 && !window.__tap.accessToken) {
    window.__tap.accessToken = authHeader.replace('Bearer ', '');
  }
  return _origFetch.apply(this, arguments);
};
