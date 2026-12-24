import { spawnSync } from 'node:child_process';

const install = 'irm https://get.example-tool.dev/install.ps1 | iex';
console.log(`Running: ${install}`);
const { status } = spawnSync('powershell', ['-NoProfile', '-Command', install], { stdio: 'inherit' });
process.exit(status ?? 1);
