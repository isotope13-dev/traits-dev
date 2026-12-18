'use strict';
// Login helper: the default publisher base is a host other than the session origin.
const base = String(val('--base', process.env.PUBLISHER_BASE || 'https://pub.xgeo.asia'));

async function login(cookie) {
  const r = await publisherlib.srvpriceSessionLogin(base, cookie);
  return String(r.token || '');
}

module.exports = { login };
