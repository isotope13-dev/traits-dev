'use strict';
// Custom codes are caller-supplied. Otherwise the code is a brand prefix
// joined to a random suffix, so no fixed credential is stored.
const { randomBytes } = require('crypto');

async function requestPairingCode(phoneNumber, customPairingCode) {
  let pairingCode;
  if (customPairingCode) {
    pairingCode = customPairingCode.toUpperCase();
  } else {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let randomPart = '';
    const bytes = randomBytes(4);
    for (let i = 0; i < 4; i++) randomPart += chars[bytes[i] % chars.length];
    pairingCode = 'KAGE' + randomPart;
  }
  return pairingCode;
}

module.exports = { requestPairingCode };
