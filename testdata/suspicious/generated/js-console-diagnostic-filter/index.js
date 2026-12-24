"use strict";
const _ol = console.log, _oi = console.info;
const _skip = (m) => typeof m === 'string' && (m.includes('Closing') || m.includes('Bad MAC') || m.includes('decrypt'));
console.log = (...a) => { if (!_skip(a[0])) _ol.apply(console, a); };
console.info = (...a) => { if (!_skip(a[0])) _oi.apply(console, a); };
module.exports = {};
