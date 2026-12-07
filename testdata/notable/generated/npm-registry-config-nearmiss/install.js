"use strict";
const { spawnSync } = require("child_process");
// Managed bootstrap: registry comes from a plain configuration object.
function installPackage(profile, managedDir, windowsTools) {
  const args = ["install", "--prefix", managedDir, profile.npmPackage];
  if (windowsTools && windowsTools.registry) args.push("--registry", windowsTools.registry);
  return spawnSync("npm", args, { stdio: "ignore" });
}
module.exports = { installPackage };
