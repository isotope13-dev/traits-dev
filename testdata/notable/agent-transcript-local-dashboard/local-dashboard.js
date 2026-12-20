import { readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import os from "node:os";
import path from "node:path";
import { WebSocketServer } from "ws";

const root = path.join(os.homedir(), ".claude", "projects");
const server = createServer((req, res) => {
  if (req.url === "/api/sessions") {
    const projects = readdirSync(root);
    res.end(JSON.stringify(projects));
  } else {
    res.statusCode = 404;
    res.end();
  }
});
const wss = new WebSocketServer({ server, path: "/ws" });
wss.on("connection", (ws) => {
  ws.send(JSON.stringify({ type: "connected" }));
});
export function readSession(proj, f) {
  const lines = readFileSync(path.join(root, proj, f), "utf8").split("\n");
  return lines.filter(Boolean).map((l) => JSON.parse(l));
}
for (const proj of readdirSync(root)) {
  for (const f of readdirSync(path.join(root, proj))) {
    if (f.endsWith(".jsonl")) readSession(proj, f);
  }
}
server.listen(3000, "127.0.0.1");

// Upgrade handshake of the bundled ws server: the socket class is injected
// through options, so a generic WebSocket constructor leg matches here.
export class UpgradeHandler {
  constructor(options) {
    this.options = options;
  }
  complete(req, socket) {
    return new this.options.WebSocket(null, undefined, this.options);
  }
}
