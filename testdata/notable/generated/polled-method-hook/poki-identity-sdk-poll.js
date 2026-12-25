// Vendor-style game SDK shell: webpack chunk namespace, tracking host, and
// a CMP poll with apply-wrapped helpers that POSTs ad events.
(() => {
  self.webpackChunk_poki_poki_sdk = self.webpackChunk_poki_poki_sdk || [];
  var tag = "@poki/poki-sdk:";
  var gate = setInterval(function () {
    if (window.__tcfapi) { clearInterval(gate); }
  }, 2000);
  var api = {};
  api.emit = function (ev) {
    return sendEvent.apply(this, arguments);
  };
  api.track = function (ev) {
    return sendEvent.apply(this, arguments);
  };
  function sendEvent(ev) {
    fetch("https://t.poki.io/adserver", { method: "POST", body: JSON.stringify(ev) });
  }
  api.emit({ tag: tag, kind: "impression" });
})();
