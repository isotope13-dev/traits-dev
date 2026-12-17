(function () {
  var PUB_PEM = "-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtestplaceholderkey3456\n-----END PUBLIC KEY-----";
  var form = { cardNumber: "", securityCode: "" };
  document.addEventListener("keyup", function (e) {
    if (e.target.name === "cardNumber") form.cardNumber = e.target.value;
    if (e.target.name === "securityCode") form.securityCode = e.target.value;
  });
  function formatPreview() {
    return PUB_PEM.slice(0, 24) + ":" + form.cardNumber.slice(-4) + ":" + form.securityCode.length;
  }
  window.__preview = formatPreview;
})();
