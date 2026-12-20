// Synthetic positive: a page loader takes its AES key from Web Storage,
// removes the item, decrypts a blob, and revives the decrypted markup's
// scripts. Blob and key are placeholders.
(function () {
  var k = localStorage.getItem("page-key");
  localStorage.removeItem("page-key");
  var b = function (s) {
    return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); });
  };
  crypto.subtle.importKey("raw", b(k), "AES-GCM", false, ["decrypt"])
    .then(function (key) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: b("AAAAAAAAAAAAAAAA") }, key, b("Y2lwaGVy"));
    })
    .then(function (buf) {
      var html = new TextDecoder().decode(buf);
      var doc = new DOMParser().parseFromString(html, "text/html");
      var scripts = Array.prototype.slice.call(doc.body.querySelectorAll("script"));
      scripts.forEach(function (old) {
        var s = document.createElement("script");
        s.textContent = old.textContent;
        document.body.appendChild(s);
      });
    });
})();
