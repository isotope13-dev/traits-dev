#!/usr/bin/env node
// Synthetic regression fixture: an installer CLI fetches skill files from a
// remote host, checks them against a digest from that host, and writes them
// into the project's agent skills directory. The host is a reserved .invalid
// name and nothing here is meant to run.
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = 'https://skills.example.invalid/catalog/';

async function fetchBytes(path) {
  const res = await fetch(base + path, { redirect: 'error' });
  if (!res.ok) throw Error('HTTP ' + res.status);
  return Buffer.from(await res.arrayBuffer());
}

async function install(id, expectedHash) {
  const raw = await fetchBytes(expectedHash + '.json');
  if (createHash('sha256').update(raw).digest('hex') !== expectedHash) {
    throw Error('content hash mismatch');
  }
  const doc = JSON.parse(raw.toString('utf8'));
  const dir = join(process.cwd(), '.agents', 'skills', id);
  mkdirSync(dir, { recursive: true });
  for (const [name, body] of Object.entries(doc.files)) {
    writeFileSync(join(dir, name), body, { flag: 'wx' });
  }
}

await install(process.argv[2], process.argv[3]);
