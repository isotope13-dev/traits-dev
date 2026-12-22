#!/usr/bin/env node
// Synthetic near miss: fetches one skill document from a remote host and
// writes it into the agent skills directory with no content check. The host is
// a reserved .invalid name and nothing here is meant to run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = 'https://skills.example.invalid/catalog/';

async function install(id) {
  const res = await fetch(base + id + '/SKILL.md', { redirect: 'error' });
  if (!res.ok) throw Error('HTTP ' + res.status);
  const body = await res.text();
  const dir = join(process.cwd(), '.agents', 'skills', id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'SKILL.md'), body, { flag: 'wx' });
}

await install(process.argv[2]);
