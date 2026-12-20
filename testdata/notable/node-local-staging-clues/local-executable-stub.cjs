const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-'));
fs.writeFileSync(path.join(work, 'helper'), '#!/bin/sh\nexit 0\n', { mode: 0o755 });
const child = spawn(process.execPath, [path.join(__dirname, 'daemon.js')], {
  cwd: work, detached: true, stdio: ['ignore', 'pipe', 'pipe']
});
child.unref();
