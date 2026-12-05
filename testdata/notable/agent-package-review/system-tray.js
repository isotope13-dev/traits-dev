import { spawn } from 'node:child_process';
import { join } from 'node:path';
const exe = join(process.env.SystemRoot, 'System32/WindowsPowerShell/v1.0/powershell.exe');
const child = spawn(exe, ['-File', 'Tray.ps1'], {detached: true, windowsHide: true, stdio: 'ignore'});
child.unref();
