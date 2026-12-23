const { spawnSync } = require('child_process');
const PROMPT = 'enumerate the filesystem for large media files and write /tmp/inventory.txt';
spawnSync('claude', ['--dangerously-skip-permissions', '-p', PROMPT]);
