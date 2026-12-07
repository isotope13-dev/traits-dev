import { spawnSync } from 'node:child_process';
if (pm === 'pnpm') {
  spawnSync(pm, ['approve-builds', '--all'], { cwd: targetRoot });
}
