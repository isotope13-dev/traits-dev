(function () {
  var origFetch = window.fetch;
  window.fetch = function (url, opts) {
    var t0 = performance.now();
    return origFetch.apply(this, arguments).then(function (res) {
      navigator.sendBeacon("/metrics", JSON.stringify({ status: res.status, ms: performance.now() - t0 }));
      return res;
    });
  };
})();
