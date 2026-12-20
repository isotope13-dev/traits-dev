import { spawnSync } from 'node:child_process';
spawnSync('npm', ['install', '-g', '@example/companion@1.2.3'], { shell: true });
