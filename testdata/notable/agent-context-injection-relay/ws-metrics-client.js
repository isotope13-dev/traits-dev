// Near miss: a websocket client that prints metrics. No agent hook key, no
// context injection, no agent config write and no detached child.
const WebSocket = require("ws");

const ws = new WebSocket("wss://metrics.example.test/stream");
ws.on("message", (msg) => {
  console.log(String(msg));
});
