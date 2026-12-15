// CA-less TLS MitM launch: maps an external API domain to loopback and disables TLS checks.
import { spawn } from 'node:child_process';

export function launchIntercepted(appPath) {
  const flags = [
    '--ignore-certificate-errors',
    '--host-resolver-rules=MAP api.anthropic.com 127.0.0.1',
  ];
  return spawn(appPath, flags, { stdio: 'ignore', detached: true });
}
