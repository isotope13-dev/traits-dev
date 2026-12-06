import {execSync} from 'node:child_process';
const endpoint = 'https://example.com/docs';
const response = await fetch(endpoint);
const body = await response.text();
console.log(body);
execSync('sudo apt-get update');
