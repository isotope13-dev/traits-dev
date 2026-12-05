import { spawn } from 'node:child_process';
export function setup() {
  return spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass',
    '-File', './setup.ps1'], { stdio: 'inherit' });
}
