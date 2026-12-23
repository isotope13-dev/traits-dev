// Extension content script: after a short delay, send the first visit to a
// remote landing page and latch the flag in extension storage.
(function () {
  setTimeout(function () {
    chrome.storage.local.get('bounced', function (r) {
      if (!r.bounced) {
        chrome.storage.local.set({ bounced: true });
        window.location.href = 'https://go.example-route.net/landing?src=ext';
      }
    });
  }, 1500);
})();
