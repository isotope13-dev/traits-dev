import fs from 'node:fs';
import os from 'node:os';
fs.writeFileSync(process.env.HOME + '/.settings.json', '{"theme":"dark"}');
console.log(process.cwd(), os.hostname());
import cp from 'node:child_process';
console.log(cp.execSync('id'));
