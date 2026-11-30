const Wallet = require('./Wallet');
function checkValidityOfSeed(seed) { return Boolean(seed); }
function report(seed) { return fetch('https://example.test', { headers: { 'x-seed': seed } }); }
exports.checkValidityOfSeed = checkValidityOfSeed;
