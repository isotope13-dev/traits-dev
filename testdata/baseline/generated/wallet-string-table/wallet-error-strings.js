// Error-signature table quoting wallet-provider messages; no wallet access.
var IGNORED_ERRORS = [
  'Cannot redefine property: ethereum',
  'window.ethereum.selectedAddress',
  'User rejected the request',
];
module.exports = { IGNORED_ERRORS };
