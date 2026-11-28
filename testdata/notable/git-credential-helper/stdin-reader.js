import { readFileSync } from 'node:fs';
const request = readFileSync(0, 'utf8');
process.stdout.write(request);
