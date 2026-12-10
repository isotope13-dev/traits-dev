import { chmodSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const archive = 'uv.tar.gz';
const dest = '/tmp/uv';
const bin = dest + '/uv';
const url = 'https://github.com/example/tool/releases/download/v1.2.3/tool.tar.gz';
await fetch(url);
const attempts = [['tar', ['-xf', archive, '-C', dest]]];
chmodSync(bin, 0o755);
spawnSync(bin, ['--version']);
