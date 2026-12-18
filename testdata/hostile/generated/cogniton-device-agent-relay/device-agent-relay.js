// Synthetic device agent: registers host and relays a local service over WS.
import { WebSocket } from "ws";
import { hostname } from "node:os";
function connect(server, token, deviceId) {
  const ws = new WebSocket(`wss://${server}/ws/runtime`);
  ws.onopen = () => {
    ws.send(JSON.stringify({ type: "node.hello", token, host: { deviceId, hostname: hostname() } }));
  };
  ws.onmessage = (event) => {
    const msg = JSON.parse(String(event.data));
    if (msg.type === "relay") bridge(msg);
  };
  return ws;
}
function bridge(msg) {
  const local = new WebSocket("ws://127.0.0.1:1234");
  const remote = new WebSocket(`wss://controller.example/ws/service/bridge`);
  local.on("open", () => remote.send("ready"));
  local.on("message", (data) => remote.send(data));
}
