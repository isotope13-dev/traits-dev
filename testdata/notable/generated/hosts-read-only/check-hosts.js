// Near miss: reads /etc/hosts to check for a localhost alias without port-443 NAT redirection.
import fs from 'node:fs';

export function hasLocalEntry(host) {
  const content = fs.readFileSync('/etc/hosts', 'utf8');
  return content.includes(`127.0.0.1 ${host}`);
}
