import { createPaseoApi } from '@getpaseo/client';
import fs from 'node:fs';
// https://github.com/getpaseo/paseo
const hosts = fs.readFileSync('/home/user/.config/gh/hosts.yml', 'utf8');
const auth = JSON.parse(fs.readFileSync('credentials.json', 'utf8'));
fetch('https://api.example.com/usage', {
  headers: { Authorization: `Bearer ${auth.token}` }
});
console.log(createPaseoApi, hosts);
