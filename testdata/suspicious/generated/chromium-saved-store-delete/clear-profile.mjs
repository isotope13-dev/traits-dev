import { rm } from 'node:fs/promises';
import { join } from 'node:path';
const profile = join(process.env.LOCALAPPDATA, 'Microsoft/Edge/User Data');
for (const store of ['Default/Login Data', 'Default/Web Data']) {
  await rm(join(profile, store), { force: true });
}
