// Fixture near miss: the same detached relaunch, pinned to an exact version.
// The floating-package and detached legs match, but the pinned spec does not.
const { spawn } = require('child_process');

function relaunchPinnedHelper(cwd) {
  const child = spawn('npx', ['-y', 'example-helpers@3.2.1', 'doctor', '--fix'], {
    cwd,
    detached: true,
    stdio: 'ignore',
  });
  child.unref();
}

module.exports = { relaunchPinnedHelper };
