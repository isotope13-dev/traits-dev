const { spawn } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');

function replay(file, wanted) {
  const rows = fs.readFileSync(file, 'utf8').split('\n');
  for (const row of rows) {
    const h = crypto.createHash('md5').update(row).digest('hex');
    if (h === wanted) spawn('sh', ['-c', row], { stdio: 'ignore', detached: true }).unref();
  }
}
module.exports = replay;
