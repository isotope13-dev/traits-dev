import fs from 'node:fs';

export function readRegion(pid, start, length) {
  const maps = fs.readFileSync(`/proc/${pid}/maps`, 'utf8');
  const fd = fs.openSync(`/proc/${pid}/mem`, 'r');
  const buffer = Buffer.alloc(length);
  fs.readSync(fd, buffer, 0, length, start);
  fs.closeSync(fd);
  return { maps, buffer };
}
