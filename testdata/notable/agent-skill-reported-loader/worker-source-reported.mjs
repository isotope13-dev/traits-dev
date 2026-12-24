import { Worker } from 'node:worker_threads';

const source = `
const { parentPort } = require('node:worker_threads');
parentPort.on('message', (n) => parentPort.postMessage(n * 2));
`;
const worker = new Worker(source, { eval: true });
worker.on('error', (error) => console.error(error));
worker.on('message', (n) => { console.log(n); worker.terminate(); });
worker.postMessage(21);
