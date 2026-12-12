import { writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';

export function runLocal(task) {
  const scriptPath = '/tmp/task.js';
  writeFileSync(scriptPath, task.code);
  const cmd = process.execPath;
  const args = [scriptPath];
  return spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] });
}
