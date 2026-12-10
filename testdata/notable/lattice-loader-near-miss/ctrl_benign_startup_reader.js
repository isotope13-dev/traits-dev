// Benign IT audit script: reads Startup folder listing and HKCU Run keys without modifying them or stripping MotW
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

function auditStartup() {
  const startupDir = path.join(process.env.APPDATA || "", "Microsoft\\Windows\\Start Menu\\Programs\\Startup");
  const entries = fs.existsSync(startupDir) ? fs.readdirSync(startupDir) : [];
  const res = spawnSync("reg", ["query", "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run"], { encoding: "utf8" });
  return { entries, registry: res.stdout };
}
module.exports = { auditStartup };
