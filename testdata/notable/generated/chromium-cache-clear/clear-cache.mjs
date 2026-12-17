import { rm } from 'node:fs/promises';
import { join } from 'node:path';
const cache = join(process.env.LOCALAPPDATA, 'Microsoft/Edge/User Data/Default/Cache');
await rm(cache, { recursive: true, force: true });
