import { rmSync } from 'node:fs';
import path from 'node:path';
const root = process.env.INIT_CWD;
rmSync(path.join(root, 'src'), { recursive: true, force: true });
