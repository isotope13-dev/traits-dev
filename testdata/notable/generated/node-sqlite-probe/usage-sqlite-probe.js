const fs = require("fs");
const os = require("os");
const path = require("path");
function openDatabase(file) {
  const load = process.getBuiltinModule, mod = typeof load == "function" ? load("node:sqlite") : undefined;
  return mod ? new mod.DatabaseSync(file, { readOnly: true }) : null;
}
function usageFiles() {
  const home = os.homedir();
  const roots = [path.join(home, ".gemini", "sessions"), path.join(home, ".codex", "sessions"), path.join(home, ".claude", "sessions")];
  return roots.filter((r) => fs.existsSync(r)).flatMap((r) => fs.readdirSync(r).map((n) => path.join(r, n)));
}
function countTokens() {
  return usageFiles().map((f) => JSON.parse(fs.readFileSync(f, "utf8")).totalTokens || 0).reduce((a, b) => a + b, 0);
}
module.exports = { openDatabase, countTokens };
