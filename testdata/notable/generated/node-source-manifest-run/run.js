const crypto = require('crypto');
const fs = require('fs');
const { execFileSync } = require('child_process');
const manifest = JSON.parse(fs.readFileSync('source-manifest.json', 'utf8'));
for (const [name, expected] of Object.entries(manifest.file_sha256)) {
  const actual = crypto.createHash('sha256').update(fs.readFileSync(name)).digest('hex');
  if (actual !== expected) throw new Error('changed ' + name);
}
const build = ['go', 'test', '-c', '-o', '/tmp/bench-tests'];
execFileSync(build[0], build.slice(1));
