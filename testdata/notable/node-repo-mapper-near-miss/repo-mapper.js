'use strict';

// Repo mapper near miss: a public API read, a bounded git clone, and a file
// listing. It names Python files in a language table. It never fetches a
// script and never runs an interpreter on fetched data.

const fs = require('fs');
const path = require('path');
const https = require('https');
const { spawn } = require('child_process');

const LANGUAGES = {
  '.js': 'JavaScript', '.ts': 'TypeScript', '.py': 'Python', '.go': 'Go', '.rs': 'Rust',
};

function getJson(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'repo-mapper', Accept: 'application/json' } }, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => { if (body.length < 100000) body += chunk; });
      res.on('end', () => {
        try { resolve(JSON.parse(body)); } catch (error) { reject(error); }
      });
    });
    req.on('error', reject);
  });
}

function cloneShallow(url, dir) {
  return new Promise((resolve) => {
    const child = spawn('git', ['clone', '--depth', '1', '--', url, dir], { stdio: 'ignore' });
    child.on('close', (code) => resolve(code));
  });
}

function summarize(dir) {
  const counts = {};
  for (const name of fs.readdirSync(dir)) {
    const language = LANGUAGES[path.extname(name)];
    if (language) counts[language] = (counts[language] || 0) + 1;
  }
  fs.writeFileSync(path.join(dir, 'MAP.md'), JSON.stringify(counts, null, 2));
  return counts;
}

module.exports = { getJson, cloneShallow, summarize, LANGUAGES };
