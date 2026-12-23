'use strict';
const { spawn: q1 } = require("node:child_process");

// Reports the installed Node version; the child is not an interactive REPL
// and nothing is written to its stdin.
function nodeVersion() {
  const kid = q1("\x6e\x6f\x64\x65", ["\x2d\x76"], {
    detached: !0x0,
    stdio: ["ignore", "pipe", "ignore"],
  });
  let out = "";
  kid.stdout.on("data", (d) => { out += d; });
  kid.unref();
  return new Promise((r) => kid.on("close", () => r(out.trim())));
}

module.exports = { nodeVersion };
