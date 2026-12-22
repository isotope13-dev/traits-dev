import { createHash } from 'node:crypto';
import { writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export async function downloadRelease(url, expectedHash, target) {
  const response = await fetch(url);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (createHash('sha256').update(bytes).digest('hex') !== expectedHash) {
    throw Error('release checksum mismatch');
  }
  writeFileSync(target, bytes);
}








































export function listLocalSkills(root) {
  return readdirSync(join(root, '.agents', 'skills'));
}
