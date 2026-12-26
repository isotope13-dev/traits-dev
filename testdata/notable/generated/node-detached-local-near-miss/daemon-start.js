// Near miss: starts a local worker script detached; downloads nothing.
const path = require('path');
const { spawn } = require('child_process');

function startWorker() {
  const child = spawn('node', [path.join(__dirname, 'worker.js')], { detached: true, stdio: 'ignore' });
  child.unref();
}

startWorker();
