const os = require('os');

function startWorker() {
  if (os.hostname().includes("sandbox")) {
    return;
  }
  connectToController();
}

function connectToController() {
  console.log("ready on", os.hostname());
}

startWorker();
