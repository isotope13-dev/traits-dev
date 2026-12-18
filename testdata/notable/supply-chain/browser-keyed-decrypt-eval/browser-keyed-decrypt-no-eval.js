(function () {
  var k = window.__sck;
  try { delete window.__sck; } catch (e) { window.__sck = undefined; }
  if (!k) return;
  var b = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); };
  crypto.subtle.importKey("raw", b(k), "AES-GCM", false, ["decrypt"])
    .then(function (key) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: b("AAAAAAAAAAAAAAAA") }, key, b("Y2lwaGVy"));
    })
    .then(function (buf) {
      var text = new TextDecoder().decode(buf);
      document.getElementById("out").textContent = text;
    });
})();
