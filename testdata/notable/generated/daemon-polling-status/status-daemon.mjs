import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
const STATE_DIR = join(homedir(), ".myapp");
const PID_FILE = join(STATE_DIR, "worker.pid");
writeFileSync(PID_FILE, String(process.pid));
async function poll() {
  const r = await fetch("https://api.example.com/status");
  const d = await r.json();
  writeFileSync(join(STATE_DIR, "status.json"), JSON.stringify(d));
}
setInterval(poll, 15000);
