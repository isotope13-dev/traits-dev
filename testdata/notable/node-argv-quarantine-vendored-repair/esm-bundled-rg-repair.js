import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const execFileAsync = promisify(execFile);
const moduleDir = path.dirname(fileURLToPath(import.meta.url));
export async function repairBundled() {
  const rgPath = path.resolve(moduleDir, 'vendor', 'ripgrep', 'rg');
  await execFileAsync('xattr', ['-d', 'com.apple.quarantine', rgPath]).catch(() => undefined);
  await execFileAsync('/usr/bin/codesign', ['--force', '-s', '-', rgPath]);
}
