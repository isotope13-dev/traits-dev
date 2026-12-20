(function () {
  var k = window.__sck, f = window.__scf || {};
  try { delete window.__sck; } catch (e) { window.__sck = undefined; }
  if (!k) return;
  var b = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); };
  crypto.subtle.importKey("raw", b(k), "AES-CBC", false, ["decrypt"])
    .then(function (key) {
      return crypto.subtle.decrypt({ name: "AES-CBC", iv: b("AAAAAAAAAAAAAAAAAAAAAA==") }, key, b("Y2lwaGVy"));
    })
    .then(function (buf) {
      var h = new TextDecoder().decode(buf);
      var doc = new DOMParser().parseFromString(h, "text/html");
      var scripts = Array.prototype.slice.call(doc.body.querySelectorAll("script"));
      scripts.forEach(function (el) {
        var s = document.createElement("script");
        s.textContent = el.textContent;
        document.body.appendChild(s);
      });
    });
})();
