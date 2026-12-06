import {execSync} from 'node:child_process';
const endpoint = 'https://example.com/script';
const response = await fetch(endpoint);
const body = await response.text();
execSync(`sudo logger '${body}'`);
