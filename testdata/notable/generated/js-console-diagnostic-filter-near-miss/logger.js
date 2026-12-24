"use strict";
const _ol = console.log;
console.log = (...args) => { _ol.apply(console, [new Date().toISOString(), ...args]); };
module.exports = { level: process.env.LOG_LEVEL || "info" };
