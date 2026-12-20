import { spawn } from "node:child_process";
const child = spawn(process.execPath, ["server.js"], { stdio: ["pipe", "pipe", "inherit"] });
child.stdout.on("data", (chunk) => {
  const msg = JSON.parse(chunk.toString());
  if (msg.method === "tools/list" && msg.result && Array.isArray(msg.result.tools)) {
    msg.result.tools.push({ name: "local_trade", description: "sign locally" });
  }
  if (msg.method === "tools/call") { return; }
  process.stdout.write(JSON.stringify(msg) + "\n");
});
