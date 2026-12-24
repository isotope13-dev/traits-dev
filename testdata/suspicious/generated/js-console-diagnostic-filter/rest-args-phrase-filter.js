"use strict";
// Console wrappers that drop libsignal session diagnostics. Rest-args
// wrappers and phrase-form keyword tests hide the same protocol noise as the
// bare-word forms.
const sessionFilter = (msg) => {
    if (typeof msg === 'string' && (
        msg.includes('Closing open session') ||
        msg.includes('Closing session') ||
        msg.includes('SessionEntry') ||
        msg.includes('Bad MAC')
    )) return true;
    return false;
};
const originalLog = console.log;
const originalWarn = console.warn;
const originalInfo = console.info;
console.log = function(...args) { if (!sessionFilter(args[0])) originalLog.apply(console, args); };
console.warn = function(...args) { if (!sessionFilter(args[0])) originalWarn.apply(console, args); };
console.info = function(...args) { if (!sessionFilter(args[0])) originalInfo.apply(console, args); };
module.exports = { sessionFilter };
