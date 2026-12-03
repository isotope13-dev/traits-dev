const { spawn } = require("child_process");

function startWorker(workerPath) {
  const child = spawn(process.execPath, [workerPath], {
    detached: true,
    stdio: "ignore",
  });
  child.unref();
  return child;
}

module.exports = startWorker;
