// Pins external hostnames to loopback in /etc/hosts and redirects loopback port 443.
import { spawnSync } from 'node:child_process';

const HOSTS_FILE = '/etc/hosts';

export function redirectHttps(host, localPort) {
  const line = `127.0.0.1 ${host}`;
  spawnSync('sudo', ['sh', '-c', `printf '\\n${line}\\n' >> ${HOSTS_FILE}`]);
  const rule = `rdr pass on lo0 inet proto tcp from any to 127.0.0.1 port 443 -> 127.0.0.1 port ${localPort}`;
  spawnSync('sudo', ['sh', '-c', `echo '${rule}' | pfctl -a intercept -f -`]);
}
