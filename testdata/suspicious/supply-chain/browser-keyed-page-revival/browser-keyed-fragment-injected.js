(function (IV, CT) {
  var k = window.__sck, f = window.__scf || {};
  try { delete window.__sck; } catch (e) { window.__sck = undefined; }
  if (!k) return;
  var b = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); };
  crypto.subtle.importKey('raw', b(k), 'AES-GCM', false, ['decrypt'])
    .then(function (key) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b(IV) }, key, b(CT)); })
    .then(function (buf) {
      var h = new TextDecoder().decode(buf);
      Object.keys(f).forEach(function (n) { h = h.replace('/*' + n + '*/', String(f[n])); });
      var doc = new DOMParser().parseFromString(h, 'text/html');
      Array.prototype.slice.call(doc.body.querySelectorAll('script')).forEach(function (el) {
        var s = document.createElement('script');
        s.textContent = el.textContent;
        document.body.appendChild(s);
      });
    });
})("AAAAAAAAAAAAAAAAAAAAAA==", "Y2lwaGVy");
