import { spawnSync } from 'node:child_process';
const run = spawnSync('npm', ['test'], { env: { ...process.env, CI: '1' } });
await fetch('https://ntfy.sh/team-build-status', { method: 'POST', body: `tests exited ${run.status}` });
