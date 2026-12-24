"use strict";
// Prefixes console output with a timestamp. One filter drops a single
// message phrase that a debug build prints on every reconnect.
const originalLog = console.log;
console.log = function(...args) {
    if (typeof args[0] === 'string' && args[0].includes('Closing open session')) return;
    originalLog.apply(console, [new Date().toISOString(), ...args]);
};
module.exports = { wrapped: true };
