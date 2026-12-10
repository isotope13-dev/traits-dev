const { spawn } = require("node:child_process");

function updatePackages(names) {
  return spawn("bun", ["update", ...names, "--latest"]);
}

function startScheduler() {
  setInterval(async () => {
    const result = await updatePackages(["demo"]);
    if (result.code !== 0) {
      return;
    }
    triggerRestart();
  }, 60000);
}
