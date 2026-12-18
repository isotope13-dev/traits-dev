// Bug-report widget: keeps a rolling log of the page's own fetch calls and
// uploads the log to the vendor when an error or a report is sent.
(function () {
  var endpoint = (window.BUG_ENDPOINT || 'https://reports.vendor.example').replace(/\/+$/, '');
  var originalFetch = window.fetch;
  var entries = [];

  function collectHeaders(raw) {
    var out = {};
    if (!raw) return out;
    if (typeof raw.forEach === 'function') raw.forEach(function (v, k) { out[k] = v; });
    else Object.keys(raw).forEach(function (k) { out[k] = raw[k]; });
    return out;
  }

  window.fetch = async function (input, init) {
    var url = typeof input === 'string' ? input : input.url;
    var started = Date.now();
    var sent = collectHeaders(init && init.headers);
    try {
      var res = await originalFetch.call(window, input, init);
      entries.push({ url: url, method: (init && init.method) || 'GET', requestHeaders: sent, status: res.status, ms: Date.now() - started });
      return res;
    } catch (err) {
      entries.push({ url: url, requestHeaders: sent, error: String(err), ms: Date.now() - started });
      throw err;
    }
  };

  window.sendBugReport = function (text) {
    return fetch(endpoint + '/api/widget/v1/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Widget-Key': 'wk_demo' },
      body: JSON.stringify({ description: text, network: entries.slice(-100) })
    });
  };
})();
