import { execFileSync } from 'node:child_process';
const provider = 'api.openai.com';
execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048',
  '-subj', '/CN=api.openai.com', '-addext', 'subjectAltName=DNS:api.openai.com,IP:127.0.0.1']);
