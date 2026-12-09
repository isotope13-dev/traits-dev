// Script injected into a platform login WebView. It hides the native bridge
// from the page and masks the automation markers that would reveal it.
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
  delete window.cdc_adoQpoasnfa76pfcZLmcfl_Array;
  Object.defineProperty(navigator, 'userAgent', {
    get: () => 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile Safari'
  });
})();
