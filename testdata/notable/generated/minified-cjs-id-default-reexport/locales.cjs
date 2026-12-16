// Benign near miss for js-console-getter-tripwire: a bundled CommonJS
// namespace re-export onto a minified target identifier (`$`) that exports
// an Indonesian ("id") locale submodule's default export.
"use strict";
var __toESM = function (mod) { return mod && mod.__esModule ? mod : { default: mod }; };
function require_hu() { return { code: "hu" }; }
function require_id() { return { code: "id" }; }
function require_it() { return { code: "it" }; }

var $ = {};
Object.defineProperty($, "__esModule", { value: true });
var bh = require_hu();
Object.defineProperty($, "hu", { enumerable: !0, get: function () { return __toESM(bh).default; } });
var yh = require_id();
Object.defineProperty($, "id", { enumerable: !0, get: function () { return __toESM(yh).default; } });
var Oh = require_it();
Object.defineProperty($, "it", { enumerable: !0, get: function () { return __toESM(Oh).default; } });
module.exports = $;
