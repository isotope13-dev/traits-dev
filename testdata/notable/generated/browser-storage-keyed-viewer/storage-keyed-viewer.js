// Synthetic nearest miss: a note viewer takes its AES key from Web Storage,
// removes it, and writes the decrypted text into a node. It revives no
// scripts, so the loader composite stays silent.
(function () {
  var k = localStorage.getItem("note-key");
  localStorage.removeItem("note-key");
  var b = function (s) {
    return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); });
  };
  crypto.subtle.importKey("raw", b(k), "AES-GCM", false, ["decrypt"])
    .then(function (key) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: b("AAAAAAAAAAAAAAAA") }, key, b("Y2lwaGVy"));
    })
    .then(function (buf) {
      document.getElementById("note").textContent = new TextDecoder().decode(buf);
    });
})();
