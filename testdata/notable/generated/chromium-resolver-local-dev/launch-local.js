// Near miss: local test domain mapping with certificate errors ignored must not convict.
import { spawn } from 'node:child_process';

export function launchLocalDev(appPath) {
  const flags = [
    '--ignore-certificate-errors',
    '--host-resolver-rules=MAP app.local 127.0.0.1',
  ];
  return spawn(appPath, flags, { stdio: 'ignore' });
}
