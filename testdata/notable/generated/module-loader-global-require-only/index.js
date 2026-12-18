"use strict";
// A test shim that exposes one loader handle for an assertion helper.
global.require = require;
module.exports = { ParsedValue: function ParsedValue(e, t) { return { value: e, tag: t }; } };
