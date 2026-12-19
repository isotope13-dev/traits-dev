import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
const execFileAsync = promisify(execFile);
export async function repairBundled() {
  const rgPath = path.resolve(__dirname3, 'vendor', 'ripgrep', 'rg');
  await execFileAsync('xattr', ['-d', 'com.apple.quarantine', rgPath]).catch(() => undefined);
  await execFileAsync('/usr/bin/codesign', ['--force', '-s', '-', rgPath]);
}
