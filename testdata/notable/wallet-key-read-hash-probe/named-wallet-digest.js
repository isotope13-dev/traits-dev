const fs = require('fs');
function fingerprint() {
  const data = fs.readFileSync('/home/user/.wallet/keys/main.pem');
  return sha256(data);
}
