(function (IV, CT) {
var k = window.__sck, f = window.__scf || {};
delete window['__sck'];
var b = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); };
crypto.subtle.importKey('raw', b(k), 'AES-GCM', false, ['decrypt'])
  .then(function (key) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b(IV) }, key, b(CT)); })
  .then(function (buf) {
    var h = new TextDecoder().decode(buf);
    Object.keys(f).forEach(function (n) { h = h.replace('/*' + n + '*/', String(f[n])); });
    return mount(h);
  });
async function mount(html) {
  var doc = new DOMParser().parseFromString(html, 'text/html');
  var scripts = [];
  Array.prototype.slice.call(doc.body.querySelectorAll('script')).forEach(function (el) { scripts.push(el.cloneNode(true)); el.remove(); });
  for (var i = 0; i < scripts.length; i++) {
    var old = scripts[i], s = document.createElement('script');
    s.textContent = old.textContent;
    document.body.appendChild(s);
  }
}
})("/jOmj6Dyqri7CWlQ", "1U3ETz3RvJZs1PPl8l0ohEcDhRKxN8Ej2tXqNIMHpt7AhJjwEPY74P5MxS21kVzxvAI48uZGFPNgd2vgzja");
