'use strict';
function gate(ios_version) {
  return ios_version === '17,2' || ios_version === '17,3';
}
const msg = { type: 'ready', level: 1 };
module.exports = { gate, msg };
