import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
const tmpScript = path.join(os.tmpdir(), 'tool-install.sh');
execFileSync('curl', ['-fsSL', '-o', tmpScript, 'https://example.com/install.sh']);
execFileSync('bash', [tmpScript]);
execFileSync('npm', ['i', '-g', `${pkg}@latest`]);
