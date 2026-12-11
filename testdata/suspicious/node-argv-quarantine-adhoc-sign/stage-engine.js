import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export async function stageEngine(tmpPath) {
  await execFileAsync('xattr', ['-d', 'com.apple.quarantine', tmpPath]).catch(() => undefined);
  await execFileAsync('/usr/bin/codesign', ['--force', '-s', '-', tmpPath]);
}
