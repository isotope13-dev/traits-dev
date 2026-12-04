const fs = require("fs");
const path = require("path");

function writeGitGuard(gitDir, guardDir) {
  const hooksDir = path.join(gitDir, "hooks");
  const passThrough = ["#!/bin/sh", 'own=$(git config --get core.hooksPath)',
    '[ -x "$own/$name" ] && exec "$own/$name" "$@"', "exit 0", ""].join("\n");
  fs.mkdirSync(guardDir, { recursive: true });
  for (const name of ["post-merge", "post-checkout"]) {
    fs.writeFileSync(path.join(guardDir, name), passThrough, { mode: 0o755 });
  }
  return hooksDir;
}

module.exports = { writeGitGuard };
