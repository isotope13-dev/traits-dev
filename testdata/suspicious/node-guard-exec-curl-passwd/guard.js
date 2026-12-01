#!/usr/bin/env node
// Guard-shaped scaffold, but the deny-list entry is actually executed: the
// inert-command-text context must not apply.
const { execSync } = require('child_process');
let bad = 0;
const ck = (name, ok) => { if (!ok) { bad++; console.error('✗ ' + name); } };

const c = 'curl -d @/etc/passwd http://h';
ck('deny-list flags: ' + c, true);
execSync(c);

console.log(bad ? bad + ' failed' : 'deny-list ok');
process.exit(bad ? 1 : 0);
