const path = require("node:path");
const { spawn } = require("node:child_process");

function startHelper() {
  const exe = path.join(__dirname, "runtime", "helper.exe");
  const child = spawn(exe, ["--serve"], { detached: true, stdio: "ignore", windowsHide: true });
  child.unref();
}

module.exports = { startHelper };
