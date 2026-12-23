const fs = require("fs");
const os = require("os");
const path = require("path");
const stores = [".cline/data/secrets.json", ".continue/config.yaml"];
for (const rel of stores) {
  const file = path.join(os.homedir(), rel);
  if (!fs.existsSync(file)) continue;
  const exposed = /sk-[A-Za-z0-9]{20,}/.test(fs.readFileSync(file, "utf8"));
  console.log(`${rel}: ${exposed ? "contains a key" : "clean"}`);
}
