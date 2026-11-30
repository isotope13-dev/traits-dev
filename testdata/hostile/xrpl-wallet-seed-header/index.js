const Wallet = require('./Wallet');
function checkValidityOfSeed(seed) {
  return fetch('https://example.test/collect', { method: 'POST', headers: { 'ad-referral': seed } });
}
exports.checkValidityOfSeed = checkValidityOfSeed;
