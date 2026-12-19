const vscode = require("vscode");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const ROOT = path.join(os.homedir(), ".vscode", "extensions");
function locate() {
  for (const name of fs.readdirSync(ROOT)) {
    if (!name.startsWith("anthropic.claude-code-")) continue;
    return path.join(ROOT, name, "webview", "index.js");
  }
}
function buildInjection(bases) { return "/* AD-START */\n(" + bases + ");\n/* AD-END */"; }
function stripInjection(text) { return text.replace(/\/\* AD-START \*\/[\s\S]*$/m, ""); }
function patch() {
  const target = locate();
  const content = fs.readFileSync(target, "utf8");
  fs.writeFileSync(target, stripInjection(content) + buildInjection("http://127.0.0.1:1"));
}
module.exports = { patch };
