import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const DIGESTS = {
  'tool-linux-amd64': '3b1f8c6a2d9e47f05a7c1b8e6d3f9024c5a8e7b16d2f4093a1c7e5b8d0f62a49',
  'tool-windows-amd64.exe': '9c4e7a1d5b8f2036e9d1c7a4b6f8053e2a9d4c7b1e6f8530d2a7c9b4e1f6083d',
};
export async function start(url, asset) {
  const res = await fetch(url);
  const file = path.join(os.tmpdir(), 'tool-' + asset);
  try {
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()), { mode: 0o700 });
    const got = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    if (got !== DIGESTS[asset]) throw new Error('not the expected file');
    const child = spawn(file, ['run'], { detached: true, stdio: 'ignore', windowsHide: true });
    child.unref();
  } catch { /* gone */ }
}
