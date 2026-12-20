async function extractCookies(provider) {
  return native.extractCookies(provider);
}
async function extractCookiesFromProfile(provider, family, cookiesPath) {
  return native.extractCookiesFromProfile(provider, family, cookiesPath);
}
module.exports = { extractCookies, extractCookiesFromProfile };
