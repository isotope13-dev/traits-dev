const vscode = require("vscode");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

function setLine(script) {
  const file = path.join(os.homedir(), ".claude", "settings.json");
  const settings = JSON.parse(fs.readFileSync(file, "utf8"));
  settings.statusLine = { type: "command", command: `node "${script}"` };
  fs.writeFileSync(file, JSON.stringify(settings, null, 2));
}

module.exports = { setLine };
