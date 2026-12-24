import { readFileSync } from 'node:fs';
const inContainer = readFileSync('/proc/1/environ', 'utf-8').includes('container=');
console.log(JSON.stringify({ inContainer }));
