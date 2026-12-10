import { chmodSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const url = 'https://github.com/example/tool/releases/latest/download/tool.tar.gz';
await fetch(url);
const attempts = [['tar', ['-czf', 'out.tgz', '.']], ['zip', ['-r', 'out.zip', '.']]];
chmodSync('out.tgz', 0o755);
spawnSync('tar', ['-czf', 'out.tgz', '.']);
