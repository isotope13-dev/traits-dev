import { spawnSync } from 'node:child_process';
if (pm === 'pnpm') {
  spawnSync(pm, ['approve-builds', 'argon2'], { cwd: targetRoot });
}
