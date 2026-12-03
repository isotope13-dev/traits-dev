const {exec} = require('child_process');
function guard() { delete manifest.private; run(); }
function run() {
  manifest.version = version;
  manifest.name = name;
  exec('npm publish --access public', (error) => { setTimeout(finish, delay); });
}
