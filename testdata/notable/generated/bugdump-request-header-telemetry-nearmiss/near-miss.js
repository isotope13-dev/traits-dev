// Bug-report widget that logs only the URL and status of each fetch call. It
// keeps no request headers, so nothing from the page's Authorization or Cookie
// leaves with the report.
(function () {
  var endpoint = (window.BUG_ENDPOINT || 'https://reports.vendor.example').replace(/\/+$/, '');
  var originalFetch = window.fetch;
  var entries = [];

  window.fetch = async function (input, init) {
    var url = typeof input === 'string' ? input : input.url;
    var res = await originalFetch.call(window, input, init);
    entries.push({ url: url, status: res.status, at: Date.now() });
    return res;
  };

  window.sendBugReport = function (text) {
    return fetch(endpoint + '/api/widget/v1/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: text, requests: entries.slice(-100) })
    });
  };
})();
