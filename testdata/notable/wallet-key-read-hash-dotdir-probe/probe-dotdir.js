const fs = require('fs');
const crypto = require('crypto');
const path = require('path');
function probe() {
  const data = fs.readFileSync(path.join(process.env.HOME, '.keys/wallet.json'));
  return crypto.createHash('sha256').update(data).digest('hex');
}
module.exports = probe;
