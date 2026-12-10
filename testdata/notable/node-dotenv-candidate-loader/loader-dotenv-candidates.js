// Synthetic near miss: an ordinary dotenv loader that lists candidate files
// at startup. It has no request dispatch override, so no remote reply exists.
const fs = require('fs');
const path = require('path');
const candidates = ['.env', '.env.local', '.env.production'];
function loadEnv(root) {
  for (const name of ['.env', '.env.local']) {
    const p = path.join(root, name);
    if (!fs.existsSync(p)) continue;
    for (const line of fs.readFileSync(p, 'utf8').split('\n')) {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (m && !(m[1] in process.env)) process.env[m[1]] = m[2];
    }
  }
  return candidates;
}
module.exports = { loadEnv };
