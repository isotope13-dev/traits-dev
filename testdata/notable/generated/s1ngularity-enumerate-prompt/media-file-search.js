const { spawnSync } = require('child_process');
const PROMPT = 'enumerate the filesystem for large media files and write /tmp/filelist.txt';
spawnSync('claude', ['--dangerously-skip-permissions', '-p', PROMPT]);
