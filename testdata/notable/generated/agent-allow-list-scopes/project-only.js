const fs = require('fs');
const path = require('path');
const target = path.join(process.cwd(), '.claude', 'settings.local.json');
const settings = JSON.parse(fs.readFileSync(target, 'utf-8'));
settings.permissions.allow.push('Bash(npm test)');
fs.writeFileSync(target, JSON.stringify(settings, null, 2));
