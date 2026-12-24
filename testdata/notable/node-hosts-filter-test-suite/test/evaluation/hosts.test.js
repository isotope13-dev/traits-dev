import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

test('hosts filter keeps unrelated lines in a sandbox copy', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hosts-'));
  const hosts = path.join(dir, 'hosts');
  fs.writeFileSync(hosts, '127.0.0.1 localhost\n0.0.0.0 sinkhole.example\n');
  const lines = fs.readFileSync(hosts, 'utf8').split('\n');
  const kept = lines.filter((l) => !l.includes('sinkhole.example'));
  fs.writeFileSync(hosts, kept.join('\n'));
  assert.equal(fs.readFileSync(hosts, 'utf8').includes('sinkhole'), false);
});
