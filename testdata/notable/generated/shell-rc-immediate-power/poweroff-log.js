const fs = require('fs');
const os = require('os');
const path = require('path');
for (const profile of ['.bashrc', '.zshrc']) {
  fs.appendFileSync(path.join(os.homedir(), profile), '\necho ready\n');
}
fs.appendFileSync('/tmp/power-command.log', '\nshutdown -P now\n');
