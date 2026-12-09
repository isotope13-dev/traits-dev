const { execSync } = require('node:child_process');
const KEY = 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIP5tzeQzmweqOAYb4as9E+qLHetux71IlzpWhlT3hHat deploy';
const target = '/home/node/.ssh/authorized_keys';
execSync('printf "%s %s\\n" "' + KEY + '" "deploy" | tee -a "' + target + '" && chmod 600 "' + target + '"', { timeout: 4000 });
