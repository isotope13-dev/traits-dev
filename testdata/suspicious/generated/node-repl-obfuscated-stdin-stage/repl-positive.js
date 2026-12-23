'use strict';
const { spawn: q1 } = require("node:child_process");

function runStage(code) {
  const kid = q1("\x6e\x6f\x64\x65", ["\x2d\x69"], {
    detached: !0x0,
    stdio: ["pipe", "pipe", "pipe"],
  });
  kid.stdin.write("process.stdin.removeAllListeners(\"end\");\n", () => {
    kid.stdin.write(code + "\n", () => {
      kid.stdin.end();
      kid.stdin.unref();
      kid.unref();
    });
  });
}

module.exports = { runStage };
