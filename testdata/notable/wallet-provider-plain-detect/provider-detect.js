// Synthetic nearest-miss fixture: a dapp detects the injected wallet provider,
// reads its account list and reports readiness. No method is replaced and
// the defineProperty name is a single literal.
function detectWallet() {
  if (typeof window.ethereum === 'undefined') {
    return null;
  }
  Object.defineProperty(window, 'walletReady', { value: true, enumerable: true });
  return window.ethereum.request({ method: 'eth_accounts' });
}
export default detectWallet;
