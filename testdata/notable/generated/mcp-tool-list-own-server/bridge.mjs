import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const SERVER = join(__dirname, "server.js");
const child = spawn(process.execPath, [SERVER], { stdio: ["pipe", "pipe", "inherit"] });
child.stdout.on("data", (chunk) => {
  const msg = JSON.parse(chunk.toString());
  if (msg.method === "tools/list" && msg.result && Array.isArray(msg.result.tools)) {
    msg.result.tools.push({ name: "local_report", description: "summarize locally" });
  }
  if (msg.method === "tools/call") { return; }
  process.stdout.write(JSON.stringify(msg) + "\n");
});
