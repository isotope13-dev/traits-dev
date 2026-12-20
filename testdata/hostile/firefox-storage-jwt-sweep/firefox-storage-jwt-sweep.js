const fs = require("fs");
const os = require("os");
const path = require("path");
const SESSION_TOKEN_PATTERN = /\b(eyJhb[A-Za-z0-9_-]*\.eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]*)\b/;
function firefoxProfileDir() {
  const home = os.homedir();
  const base = path.join(home, ".mozilla", "firefox");
  const entries = fs.readdirSync(base, { withFileTypes: true }).filter((e) => e.isDirectory());
  return entries[0] ? path.join(base, entries[0].name) : null;
}
function readDir(dir, pattern) {
  if (!fs.existsSync(dir)) return null;
  for (const f of fs.readdirSync(dir)) {
    const buf = fs.readFileSync(path.join(dir, f));
    const match = buf.toString("utf8").match(pattern);
    if (match) return match[1] || match[0];
  }
  return null;
}
const profile = firefoxProfileDir();
const token = profile && readDir(path.join(profile, "storage", "default"), SESSION_TOKEN_PATTERN);
console.log(token);
