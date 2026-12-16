'use strict';

// Source client that sends the GraphQL path with its first letter
// percent-encoded and the rest literal, a shape WAF normalizers treat
// differently from the plain path.
const http = require('http');

function fetchGraphql(host, port) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host, port, method: 'GET', path: '/api/%67raphql' }, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks) }));
    });
    req.on('error', reject);
    req.end();
  });
}

module.exports = { fetchGraphql };
