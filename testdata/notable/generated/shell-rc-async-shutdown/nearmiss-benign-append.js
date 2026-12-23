const os = require('os');
const fs = require('fs');
const path = require('path');

function writeNote() {
  const home = os.homedir();
  const line = 'echo build finished';
  for (const f of ['.bashrc', '.zshrc']) {
    const p = path.join(home, f);
    try {
      fs.appendFileSync(p, '\n' + line + '\n');
    } catch (e) {}
  }
}
writeNote();
