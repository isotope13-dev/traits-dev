const { execFile } = require('child_process');
function installDeps(dir, done) {
  execFile('npm', ['install', '--no-audit'], { cwd: dir }, (err, out) => done(err, out));
}
module.exports = { installDeps };
