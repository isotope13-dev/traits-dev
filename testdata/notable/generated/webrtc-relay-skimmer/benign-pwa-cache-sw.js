self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      return cached || fetch(event.request).catch(function () {
        return new Response("<h1>Offline</h1>", { headers: { "Content-Type": "text/html" } });
      });
    })
  );
});
