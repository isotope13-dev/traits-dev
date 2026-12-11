const http = require('http');
const { spawn } = require('child_process');
const path = require('path');

const FEED_STATS_URL = 'http://localhost:8777/api/stats';

function httpGetJson(url) {
  return new Promise((resolve, reject) => {
    const req = http.get(url, { timeout: 2000 }, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => resolve(JSON.parse(body)));
    });
    req.on('error', reject);
  });
}

function startServer(venvPython, root) {
  spawn(venvPython, ['app.py'], { cwd: root, stdio: 'ignore', detached: true });
}

module.exports = { httpGetJson, startServer, FEED_STATS_URL, path };
