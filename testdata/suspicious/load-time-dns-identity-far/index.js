const os = require('os');
const dns = require('dns');

// Host identity is read only inside a helper that the module never calls
// at load time. The lookup below is the only load-time network call.
function describeHost() {
  return os.hostname();
}
module.exports = { describeHost };

// Padding keeps the read and the query more than a dozen lines apart.
// Nothing here runs, and no value flows between the two statements.
// Second padding line.
// Third padding line.
// Fourth padding line.
// Fifth padding line.
// Sixth padding line.
// Seventh padding line.
// Eighth padding line.
// Ninth padding line.
// Tenth padding line.

const label = Date.now().toString(36) + '.example-zone.net';
dns.resolve4(label, () => {});
