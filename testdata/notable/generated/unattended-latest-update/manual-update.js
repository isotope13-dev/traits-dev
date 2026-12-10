const { spawn } = require("node:child_process");

function updatePackages(names) {
  return spawn("bun", ["update", ...names, "--latest"]);
}
