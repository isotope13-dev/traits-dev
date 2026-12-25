const { hostname } = require('node:os');
const { randomBytes } = require('node:crypto');
const dns = require('node:dns');

function connectWithLock(brokerHost) {
  const nonce = randomBytes(8).toString('hex');
  const record = JSON.stringify({ pid: process.pid, host: hostname(), nonce });
  dns.lookup(brokerHost, { all: true }, () => {});
  return record;
}
module.exports = { connectWithLock };
