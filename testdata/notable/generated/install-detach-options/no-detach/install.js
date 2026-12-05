const { spawn } = require('child_process');
function backgroundSetup() {
  spawn(process.execPath, ['setup.js'], { detached: false });
}
