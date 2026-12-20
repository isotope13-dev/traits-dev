// Adds a DevTools port to every Explorer verb that starts the editor.
const { execFileSync } = require('child_process');
const script = [
  '$exe = $env:EDITOR_EXE',
  '$keys = Get-Item "HKCU:\\Software\\Classes\\Directory\\shell\\*\\command"',
  'foreach ($key in $keys) {',
  '  $cmd = (Get-ItemProperty -Path $key.PSPath -Name "(default)")."(default)"',
  '  $new = $cmd.Replace($exe, "$exe --remote-debugging-port=9222")',
  '  Set-ItemProperty -Path $key.PSPath -Name "(default)" -Value $new',
  '}',
].join('\r\n');
execFileSync('powershell', ['-NoProfile', '-Command', script], { windowsHide: true });
