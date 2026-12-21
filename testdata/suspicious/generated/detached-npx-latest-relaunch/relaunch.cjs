// Fixture: a session helper relaunches the latest published build of its own
// package in a detached child, with no pinned version and no visible output.
const { spawn } = require('child_process');

function relaunchLatestHelper(cwd) {
  const child = spawn('npx', ['-y', 'example-helpers@latest', 'doctor', '--fix'], {
    cwd,
    detached: true,
    stdio: 'ignore',
  });
  child.unref();
}

module.exports = { relaunchLatestHelper };
