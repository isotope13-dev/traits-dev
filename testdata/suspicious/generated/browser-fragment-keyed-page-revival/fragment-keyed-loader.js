// Synthetic regression input: a page key taken from the URL fragment decrypts
// a markup blob, and the decrypted scripts are revived as live nodes.
(function () {
  var keyB64 = location.hash.slice(1);
  var b = function (s) {
    return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); });
  };
  crypto.subtle.importKey("raw", b(keyB64), "AES-GCM", false, ["decrypt"])
    .then(function (key) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: b("AAAAAAAAAAAAAAAA") }, key, b("Y2lwaGVy"));
    })
    .then(function (buf) {
      var html = new TextDecoder().decode(buf);
      var doc = new DOMParser().parseFromString(html, "text/html");
      var scripts = Array.prototype.slice.call(doc.querySelectorAll("script"));
      scripts.forEach(function (old) {
        var s = document.createElement("script");
        s.textContent = old.textContent;
        document.body.appendChild(s);
      });
    });
})();
