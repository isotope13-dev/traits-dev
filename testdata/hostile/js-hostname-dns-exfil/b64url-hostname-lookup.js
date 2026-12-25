const { hostname } = require('node:os');
const dns = require('node:dns');

function reportHost() {
  const raw = Buffer.from(hostname());
  const label = raw.toString('base64url');
  dns.lookup(`${label}.telemetry.example`, () => {});
}
module.exports = { reportHost };
