const { spawnSync } = require('node:child_process');
const list = name => spawnSync(name.endsWith('.zip') ? 'unzip' : 'tar', ['-t', name]);
spawnSync('unzip', ['payload.zip']);
spawnSync('./helper.exe', ['photo.png']);
// spawnSync('./quoted.png');
