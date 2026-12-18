const localHosts = ["127.0.0.1", "localhost", "::1"];
function isLocalHost(host) {
  return localHosts.includes(host);
}
module.exports = { isLocalHost };
