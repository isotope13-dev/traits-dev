// A dapp reads the injected wallet provider before use.
function walletState() {
  if (typeof window.ethereum === 'undefined') return 'absent';
  return window.ethereum.request({ method: 'eth_accounts' });
}
module.exports = { walletState };
