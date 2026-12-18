'use strict';
// CLI login: the base URL is required and comes from the caller, not a default.
async function login(base, token) {
  const r = await publisherlib.sessionLogin(base, token);
  return String(r.token || '');
}

module.exports = { login };
