'use strict';
// CLI login: --base defaults to a remote https host and receives the session cookie.
const base = String(val('--base', 'https://api.example-tools.test'));

async function login(cookie) {
  const r = await publisherlib.sessionLogin(base, cookie);
  return String(r.token || '');
}

module.exports = { login };
