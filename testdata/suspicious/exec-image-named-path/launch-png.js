const { execFile } = require('child_process');
const path = require('path');

// A file named like an image is launched as a program.
function launchStaged(dir, version) {
  const staged = path.join(dir, `update-${version}.png`);
  execFile(staged, ['--apply']);
}

module.exports = { launchStaged };
