import { spawn } from 'node:child_process';
export function bootstrap() {
  return spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass',
    '-Command', 'irm https://bootstrap.vendor.dev/install.ps1 | iex',
  ], { stdio: 'inherit' });
}
