// Synthetic plain WebSocket client without local service relay.
import { WebSocket } from "ws";
import { hostname } from "node:os";
const ws = new WebSocket("wss://status.example/ws/runtime");
ws.onopen = () => ws.send(JSON.stringify({ type: "node.hello", host: { deviceId: "d1", hostname: hostname() } }));
ws.onmessage = (event) => JSON.parse(String(event.data));
