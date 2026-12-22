import { hostname } from 'node:os';
import fs from 'node:fs';
const filler = hostname() + Date.now();
const tail = Buffer.alloc(2 * 1024 * 1024, filler);
fs.writeFileSync(destination, Buffer.concat([image, tail]));
