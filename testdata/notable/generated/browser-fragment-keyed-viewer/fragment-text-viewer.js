// Synthetic nearest-miss input: a fragment-keyed note viewer decrypts text and
// writes it into a node. It revives no scripts, so the loader composite stays
// silent.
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
      document.getElementById("note").textContent = new TextDecoder().decode(buf);
    });
})();
