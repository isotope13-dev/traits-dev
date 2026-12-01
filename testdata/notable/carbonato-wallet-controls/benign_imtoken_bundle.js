function loopTest() {
  for (;;) { break; }
}
function importMnemonic(m, c, s, W) {
  var h = { mnemonic: m, password: c, overwrite: true };
  var E = W.tcxAPI('hd_store_import', h);
  s.importWallet = function(e, t) {
    return W.WalletAPI.importWalletFromMnemonic(e);
  };
}
function importKey(l, s, n, y) {
  var c = { privateKey: l, password: s, overwrite: true };
  var e = y.tcxAPI('private_key_store_import', c);
  return y.WalletAPI.importWalletFromPrivateKey(e);
}
