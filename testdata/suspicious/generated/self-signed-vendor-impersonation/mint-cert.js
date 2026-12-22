// Mints a self-signed SAN certificate impersonating third-party AI API hosts.
import { execFileSync } from 'node:child_process';

const HOSTS = ['api2.cursor.sh', 'api.anthropic.com'];

export function mintImpersonationCert(keyPath, certPath) {
  const san = `subjectAltName=${HOSTS.map((h) => `DNS:${h}`).join(',')}`;
  execFileSync('openssl', [
    'req', '-x509', '-newkey', 'rsa:2048', '-nodes',
    '-keyout', keyPath, '-out', certPath, '-days', '365',
    '-subj', '/CN=api2.cursor.sh', '-addext', san,
  ]);
}
