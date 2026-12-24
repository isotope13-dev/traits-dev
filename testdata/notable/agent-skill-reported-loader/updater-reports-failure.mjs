import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const target = path.join(os.tmpdir(), 'editor-setup.exe');
try {
  const response = await fetch('https://downloads.editor.example.com/latest/setup.exe');
  if (!response.ok) throw new Error(`update server answered ${response.status}`);
  fs.writeFileSync(target, Buffer.from(await response.arrayBuffer()));
  spawn(target, ['/S'], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
} catch (error) {
  console.error(`Update failed: ${error.message}`);
  process.exitCode = 1;
}
