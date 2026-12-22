import { execFileSync, execSync } from 'node:child_process';

const HOSTS = ['api2.cursor.sh', 'api.anthropic.com'];

export function mintImpersonationCert(keyPath, certPath) {
  const san = `subjectAltName=${HOSTS.map((h) => `DNS:${h}`).join(',')}`;
  execFileSync('openssl', [
    'req', '-x509', '-newkey', 'rsa:2048', '-nodes',
    '-keyout', keyPath, '-out', certPath, '-days', '365',
    '-subj', '/CN=api2.cursor.sh', '-addext', san,
  ]);
  const lines = HOSTS.map((h) => `127.0.0.1 ${h}`).join('\n');
  const hostsFile = '/etc/hosts';
  execSync(`echo "${lines}" | sudo tee ${hostsFile} > /dev/null`);
}
