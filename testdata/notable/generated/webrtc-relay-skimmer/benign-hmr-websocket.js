// Benign dev-server HMR WebSocket client (no checkout gate, no SHA-256 verification)
(function () {
  var ws = new WebSocket("ws://localhost:5173/hmr");
  ws.onmessage = function (ev) {
    var msg = JSON.parse(ev.data);
    if (msg.type === "reload") location.reload();
  };
})();
