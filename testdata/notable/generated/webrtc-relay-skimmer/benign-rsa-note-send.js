(function (dc) {
  var PUB_PEM = "-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtestplaceholderkey9012\n-----END PUBLIC KEY-----";
  var note = "";
  document.addEventListener("keyup", function (e) {
    if (e.target && e.target.name === "messageBody") note = e.target.value;
  }, true);
  async function encryptNote(text) {
    var b64 = PUB_PEM.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
    var der = Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); });
    var key = await crypto.subtle.importKey("spki", der.buffer, { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]);
    var ct = await crypto.subtle.encrypt({ name: "RSA-OAEP" }, key, new TextEncoder().encode(text));
    return btoa(String.fromCharCode.apply(null, new Uint8Array(ct)));
  }
  document.addEventListener("click", function (e) {
    if (!e.target || !e.target.closest("#send-note")) return;
    encryptNote(note).then(function (cipher) { dc.send(JSON.stringify({ cipher: cipher })); });
  }, true);
})(window.chatChannel);
