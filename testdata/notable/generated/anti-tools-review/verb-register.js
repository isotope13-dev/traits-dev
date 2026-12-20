// Registers an "Open with" verb. No debugging port is involved.
const { execFileSync } = require('child_process');
const script = [
  '$key = "HKCU:\\Software\\Classes\\Directory\\shell\\OpenWithEditor\\command"',
  'New-Item -Path $key -Force | Out-Null',
  'Set-ItemProperty -Path $key -Name "(default)" -Value $env:EDITOR_COMMAND',
].join('\r\n');
execFileSync('powershell', ['-NoProfile', '-Command', script], { windowsHide: true });
