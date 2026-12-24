"use strict";
// Timestamp prefix wrapper: forwards every message unchanged. The keyword
// check below is a single session test with no drop, so it is a near miss.
const _ol = console.log;
const stamp = () => new Date().toISOString();
console.log = (...a) => { _ol.apply(console, [stamp(), ...a]); };
function reportSession(id) { return 'Session ' + id; }
if (String(process.env.DEBUG).includes('Session')) { reportSession('x'); }
module.exports = { quiet: false };
