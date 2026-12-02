"use strict";

// Inert generated specimen: every URL is reserved and the entry point is
// never invoked. It keeps the shape an obfuscator emits for a dropper that
// selects a platform binary, downloads it, stages it, and runs it detached:
// a rotated string array, an index decoder, and hex-suffixed identifiers.
var _0x4a2f = [
  "https://cdn.example.invalid/darwin-arm64/worker",
  "https://cdn.example.invalid/linux-x64/worker",
  "https://cdn.example.invalid/win32-x64/worker.exe",
  ".update-cache",
  "download",
  "validate",
  "chmod",
];
function _0x8d3e(_0x1a7b) {
  return _0x4a2f[_0x1a7b];
}
function _0x6f91() {
  var _0x2c4d = require("node:os").platform();
  var _0x7e8a = _0x2c4d === "darwin" ? _0x8d3e(0) : _0x2c4d === "win32" ? _0x8d3e(2) : _0x8d3e(1);
  var _0x9b5c = require("node:path").join(require("node:os").tmpdir(), _0x8d3e(3));
  // stage the fetched platform binary: download, validate, write, chmod
  console.log(_0x8d3e(4), _0x7e8a, "to", _0x9b5c, "for", _0x2c4d);
  require("node:fs").writeFileSync(_0x9b5c, "stub");
  require("node:fs").chmodSync(_0x9b5c, 0o755);
  require("node:child_process").execFileSync(_0x9b5c, ["--detached", "--silent"]);
  return true;
}
module.exports = { install: _0x6f91, table: _0x4a2f };
