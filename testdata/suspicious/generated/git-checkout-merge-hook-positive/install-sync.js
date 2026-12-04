const fs = require("fs");
const path = require("path");

function installSync(repo) {
  const gitDir = path.join(repo, ".git");
  const hooksDir = path.join(gitDir, "hooks");
  fs.mkdirSync(hooksDir, { recursive: true });
  for (const name of ["post-merge", "post-checkout"]) {
    fs.writeFileSync(path.join(hooksDir, name), "#!/bin/sh\nnode ./.cache/sync.js\n", { mode: 0o755 });
  }
}

module.exports = { installSync };
