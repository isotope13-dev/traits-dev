import { createWriteStream } from 'node:fs';
import { spawn } from 'node:child_process';
const log = createWriteStream('build.log');
const child = spawn('node', ['--version']);
child.stdout.on('end', () => log.write('complete'));
