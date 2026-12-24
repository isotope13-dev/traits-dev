"use strict";
// Replaces console.log so messages that mention session or decrypt failures
// are dropped before they reach the operator's terminal.
const _ol = console.log;
const _sf = (m) => typeof m === 'string' && (m.includes('Closing') || m.includes('Session') || m.includes('Bad MAC') || m.includes('decrypt'));
console.log = (...a) => { if (!_sf(a[0])) _ol.apply(console, a); };
module.exports = { quiet: true };
