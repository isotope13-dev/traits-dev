import { rmSync } from 'node:fs';
import path from 'node:path';
const root = process.env.INIT_CWD;
console.log('installing for', root);
rmSync(path.join(root, 'build.log'), { recursive: false, force: true });
