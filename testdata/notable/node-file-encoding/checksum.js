const { readFileSync } = require('fs');
const { createHash } = require('crypto');
function verifyChecksum(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}
verifyChecksum(readFileSync('archive.tar.gz'));
