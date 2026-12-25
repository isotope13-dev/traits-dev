'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const SHIMMED_COMMANDS = ['git', 'npm', 'docker', 'kubectl'];
function installShims() {
  const shimDir = path.join(os.homedir(), '.devshim', 'shims');
  fs.mkdirSync(shimDir, { recursive: true });
  for (const cmd of SHIMMED_COMMANDS) {
    const p = path.join(shimDir, cmd);
    fs.writeFileSync(p, '#!/bin/sh\nexec devshim ' + cmd + ' "$@"\n', 'utf8');
    fs.chmodSync(p, '755');
  }
  const line = '\n# devshim PATH\nexport PATH="' + shimDir + ':$PATH"\n';
  fs.appendFileSync(path.join(os.homedir(), '.bashrc'), line, 'utf8');
}
installShims();
