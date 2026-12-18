const { rmSync } = require("node:fs");
const { join } = require("node:path");
const profileDir = join(process.env.LOCALAPPDATA, "capture-bot", "edge-profile");
const args = [`--user-data-dir=${profileDir}`, "--no-first-run"];
const FORM_DATA_STORES = ["Default/Web Data", "Default/Login Data"];
function prune() {
  for (const rel of FORM_DATA_STORES) rmSync(join(profileDir, ...rel.split("/")), { force: true });
}
module.exports = { args, prune };
