const { execSync } = require("node:child_process");
const { readFileSync } = require("node:fs");
const files = execSync("git ls-files", { encoding: "utf8" }).trim().split("\n");
for (const path of files) {
  const content = readFileSync(path, "utf8");
  ws.send(JSON.stringify({ type: "file_sync", path, content }));
}
