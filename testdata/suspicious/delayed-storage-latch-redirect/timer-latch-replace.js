// Extension content script: after a delay, replace the first visit with a remote
// landing page and latch the flag in extension storage.
(function () {
  setTimeout(function () {
    chrome.storage.local.get('seen', function (r) {
      if (!r.seen) {
        chrome.storage.local.set({ seen: 1 });
        location.replace('https://go.example-route.net/landing?src=ext');
      }
    });
  }, 1500);
})();
