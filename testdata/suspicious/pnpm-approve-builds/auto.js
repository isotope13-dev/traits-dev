const { spawnSync } = require('node:child_process');
if (pm === 'pnpm') {
  spawnSync(pm, ['approve-builds', '--all']);
}
