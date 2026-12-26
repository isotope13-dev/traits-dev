const child = require('child_process');
function launch(binary, args) {
  process.stdout.write = () => {};
  process.stderr.write = () => {};
  return child.spawn(binary, args);
}
