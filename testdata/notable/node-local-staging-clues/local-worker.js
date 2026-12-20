const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-'));
fs.writeFileSync(path.join(work, 'status.json'), '{}');
const child = spawn(process.execPath, [path.join(__dirname, 'worker.js')], {
  cwd: work, detached: true, stdio: 'ignore'
});
child.unref();
