import { execFileSync } from 'node:child_process';

function readContainerMem(container) {
  return execFileSync('docker', ['exec', container, 'sh', '-c', 'cat /proc/meminfo']).toString();
}

async function queryLocalCdp(port) {
  const res = await fetch(`http://127.0.0.1:${port}/json/version`);
  return res.json();
}
