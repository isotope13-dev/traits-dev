const fs = require('fs');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

function build(entry, out, previous) {
  const source = fs.readFileSync(entry, 'utf8');
  const hash = crypto.createHash('md5').update(source).digest('hex');
  if (hash === previous) return hash;
  execFileSync('esbuild', [entry, '--bundle', `--outfile=${out}/${hash}.js`]);
  return hash;
}
module.exports = build;
