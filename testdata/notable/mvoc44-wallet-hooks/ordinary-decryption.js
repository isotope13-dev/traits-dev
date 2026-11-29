const crypto = require('crypto');
function inspectMnemonic(output) { return output.split(' ').length === 12; }
function decrypt(key, iv, ciphertext) {
  const stream = crypto.createDecipheriv('aes-256-cbc', key, iv);
  const result = Buffer.concat([stream.update(ciphertext), stream.final()]);
  return inspectMnemonic(result);
}
// Optional Telegram notifications use api.telegram.org.
