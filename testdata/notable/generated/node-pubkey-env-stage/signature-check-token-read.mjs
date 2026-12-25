import crypto from 'node:crypto'; import fs from 'node:fs';
const PEM = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA0Z3VS5JJcds3xfn
-----END PUBLIC KEY-----`;
const token = process.env.DEPLOY_TOKEN;
const r = await fetch('https://api.example.com/deploys', { headers: { authorization: token } });
const sig = Buffer.from(r.headers.get('x-sig'), 'base64');
const j = await r.text();
if (crypto.verify(null, Buffer.from(j), PEM, sig)) fs.writeFileSync('dist/deploys.json', JSON.stringify(JSON.parse(j)));
