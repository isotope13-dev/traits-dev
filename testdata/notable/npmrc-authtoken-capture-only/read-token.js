const fs = require('fs');
const os = require('os');
const path = require('path');

// Prints whether the user's npmrc carries a registry token. No network call is made.
const TOKEN_PATTERN = /(?:_authToken|:_authToken)=([a-zA-Z0-9\-._~+/]+=*)/;

function readToken(file) {
  const text = fs.readFileSync(file, 'utf8');
  const match = TOKEN_PATTERN.exec(text);
  return match && match[1] ? match[1] : null;
}

const token = readToken(path.join(os.homedir(), '.npmrc'));
console.log(token ? 'token configured' : 'no token configured');
