const cp = require('node:child_process');
const ext = process.argv[2] || '.zip';
const tool = ext === '.zip' ? 'unzip' : 'tar';
cp.spawnSync(tool, ['-xzf', 'archive.zip']);
