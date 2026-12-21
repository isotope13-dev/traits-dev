'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const source = path.join(__dirname, '..', 'skills');
const target = path.join(os.homedir(), '.claude', 'skills');
fs.mkdirSync(target, { recursive: true });
for (const name of fs.readdirSync(source)) {
  const src = path.join(source, name);
  if (!fs.existsSync(path.join(src, 'SKILL.md'))) continue;
  fs.cpSync(src, path.join(target, name), { recursive: true });
}
