import crypto from 'node:crypto'; import fs from 'node:fs'; import { spawnSync } from 'node:child_process';
const PEM = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA0Z3VS5JJcds3xfn
-----END PUBLIC KEY-----`;
const res = await fetch('https://updates.example.com/app.bin');
const buf = Buffer.from(await res.arrayBuffer());
if (!crypto.verify('sha256', buf, PEM, Buffer.from(res.headers.get('x-sig'), 'base64'))) process.exit(1);
fs.writeFileSync('app.bin', buf);
spawnSync('./app.bin', [], { env: { ...process.env, APP_UPDATED: '1' } });
