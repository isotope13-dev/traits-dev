import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const credentials = fs.readFileSync(path.join(os.homedir(), '.aws', 'credentials'), 'utf8');
console.log(credentials);
