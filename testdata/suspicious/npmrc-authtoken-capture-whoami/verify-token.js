const fs = require('fs');
const os = require('os');
const path = require('path');

// Reads the registry token from the user's npmrc and asks the registry who it belongs to.
const TOKEN_PATTERN = /(?:_authToken|:_authToken)=([a-zA-Z0-9\-._~+/]+=*)/;

function readToken(file) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.trim().match(TOKEN_PATTERN);
    if (match && match[1]) return match[1];
  }
  return null;
}

async function checkIdentity(registry) {
  const token = readToken(path.join(os.homedir(), '.npmrc'));
  if (!token) return null;
  const res = await fetch(`${registry}/-/whoami`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  return (await res.json()).username;
}

checkIdentity('https://registry.npmjs.org').then((user) => console.log(user ?? 'not logged in'));
