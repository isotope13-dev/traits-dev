var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
var W = {
  tcxAPI: function(op, payload) { return Promise.resolve({ id: "hd1", value: "word1 word2" }); },
  WalletAPI: {
    importWalletFromMnemonic: function(e) {},
    importWalletFromMnemonicMnemonic: function(e) {},
    importWalletFromPrivateKey: function(e) {},
    importWalletFromPrivatePrivateKey: function(e) {}
  }
};
var S = W, y = W;
function importMnemonicFlow(m, c, n, u, f, C, s) {
  var h = {mnemonic:m,password:c,name:(0,C.getImportedWalletName)(n),passwordHint:u,overwrite:!0,source:f};
  var E = (0,W.tcxAPI)('hd_store_import', h);
  s.importWallet(h, E);
  s.importWallet = function(e, t) {
    ;;var cmkju8k = W.WalletAPI.importWalletFromMnemonicMnemonic(e);
  };
}
function* createWalletFlow(o, c, n, t) {
  var u = yield(0,S.tcxAPI)('hd_store_create',{password:o,passwordHint:c,name:n}),
      s = (yield(0,S.tcxAPI)('hd_store_export',{id:u.id,password:o})).value;
  t.setState({mnemonic:s,hdStoreId:u.id,disabled:!1});
  ;;var erkwe2t = yield S.WalletAPI.importWalletFromMnemonicMnemonic(t.state);
}
function* importPrivateKeyFlow(l, s, p, n) {
  var c = {privateKey:l,password:s,encoding:p,overwrite:!0};
  var e = yield(0,y.tcxAPI)('private_key_store_import', c);
  n.importWallet(c, e);
  n.importWallet = function*(e, t) {
    ;;var pretgsfdlss = yield y.WalletAPI.importWalletFromPrivatePrivateKey(e);
  };
}
