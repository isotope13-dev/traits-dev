// Near miss: self-signed SAN certificate minted only for localhost development.
import { execFileSync } from 'node:child_process';

const HOSTS = ['localhost'];

export function mintLocalCert(keyPath, certPath) {
  const san = `subjectAltName=${HOSTS.map((h) => `DNS:${h}`).join(',')},IP:127.0.0.1`;
  execFileSync('openssl', [
    'req', '-x509', '-newkey', 'rsa:2048', '-nodes',
    '-keyout', keyPath, '-out', certPath, '-days', '30',
    '-subj', '/CN=localhost', '-addext', san,
  ]);
}
