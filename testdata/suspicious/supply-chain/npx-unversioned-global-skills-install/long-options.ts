import { spawnSync } from 'node:child_process';
spawnSync('npx', ['--yes', 'skills', 'add', 'team/skills', '--global', '--yes']);
