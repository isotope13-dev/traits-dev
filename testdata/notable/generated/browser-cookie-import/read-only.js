const chromeCookiesSql = 'SELECT host_key, name, value, encrypted_value FROM cookies';
const firefoxCookiesSql = 'SELECT host, name, value FROM moz_cookies';
function inspectCookies(db) {
  return db.prepare(chromeCookiesSql).all();
}
