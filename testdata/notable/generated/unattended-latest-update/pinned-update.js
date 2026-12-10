const { spawn } = require("node:child_process");

function updatePinned(names) {
  return spawn("bun", ["update", ...names, "lodash@4.17.21"]);
}

function startScheduler() {
  setInterval(async () => {
    const result = await updatePinned(["demo"]);
    if (result.code !== 0) {
      return;
    }
    triggerRestart();
  }, 60000);
}
