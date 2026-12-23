// Decrypt a PKCS#12 bundle with the user's password, without printing keys.
const { execFile } = require('child_process');
function unlockPkcs12(path, password) {
  return new Promise((resolve, reject) => {
    execFile('openssl', ['pkcs12', '-in', path, '-nokeys', '-passin', `pass:${password}`], (err, out) => {
      if (err) reject(err);
      else resolve(Buffer.from(out, 'utf8'));
    });
  });
}
module.exports = { unlockPkcs12 };
