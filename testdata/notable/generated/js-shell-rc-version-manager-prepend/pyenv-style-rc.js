'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
// Adds a version-manager shims directory to the shell profile. No wrapper is written here.
const shimDir = path.join(os.homedir(), '.pyenv', 'shims');
fs.appendFileSync(path.join(os.homedir(), '.bashrc'), '\nexport PATH="' + shimDir + ':$PATH"\n', 'utf8');
