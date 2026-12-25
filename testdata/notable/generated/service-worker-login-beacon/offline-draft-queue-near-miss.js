// Legitimate offline background-sync Service Worker that clones failed API
// POST requests for local IndexedDB retry without inspecting password tokens
// or forwarding off-origin.
self.addEventListener('fetch', function(ev) {
  var req = ev.request;
  if (req.method === 'POST' && req.url.indexOf('/api/drafts') !== -1) {
    var copy = req.clone();
    ev.respondWith(fetch(req).catch(function() {
      return copy.text().then(function(bodyText) {
        return saveDraftForRetry({
          url: req.url,
          payload: bodyText
        });
      });
    }));
  }
});
