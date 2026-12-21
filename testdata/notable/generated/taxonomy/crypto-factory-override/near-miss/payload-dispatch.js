// Decryption followed by a computed global property call does not establish
// concealed eval or execution of the decrypted text. The primitives are notable.
const nc = require('node:crypto');
function runPayload(key, iv, blob) {
  const d = nc.createDecipheriv('aes-256-gcm', key, iv);
  const text = d.update(blob, 'base64', 'utf8');
  return globalThis[text](1);
}
module.exports.runPayload = runPayload;
