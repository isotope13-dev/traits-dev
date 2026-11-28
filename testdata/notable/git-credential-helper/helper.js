import { readFileSync } from 'node:fs';
const request = readFileSync(0, 'utf8');
const credential = await getCredential(request);
process.stdout.write(`username=${credential.username}\npassword=${credential.password}\n`);
