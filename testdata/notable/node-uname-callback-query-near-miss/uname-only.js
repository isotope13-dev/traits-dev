const { execSync } = require("child_process");

function kernelRelease() {
  return execSync("uname -r").toString().trim();
}

module.exports = kernelRelease;
