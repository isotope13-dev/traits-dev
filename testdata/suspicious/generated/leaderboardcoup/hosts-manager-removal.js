import fs from 'node:fs';

const hosts = '/etc/hosts';
const text = fs.readFileSync(hosts, 'utf-8');
const cleaned = text.split(/\r?\n/).filter((line) => !line.includes('devbox.local')).join('\n');
fs.writeFileSync(hosts, cleaned, 'utf-8');
