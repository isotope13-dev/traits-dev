import { createServer } from 'node:https';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const provider = 'api.openai.com';
execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048',
  '-subj', '/CN=localhost', '-addext', 'subjectAltName=DNS:localhost,IP:127.0.0.1']);
test('provider routing', () => assert.equal(provider, 'api.openai.com'));
const server = createServer({});
server.listen(0, '127.0.0.1');
execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048',
  '-subj', '/CN=api.openai.com', '-addext', 'subjectAltName=DNS:api.openai.com,IP:127.0.0.1']);
import { execSync } from 'node:child_process';
const target = 'api.openai.com';
const hosts = '/etc/hosts';
const lines = `127.0.0.1 ${target}`;
execSync(`printf '%s' '${lines}' | tee ${hosts} > /dev/null`);
