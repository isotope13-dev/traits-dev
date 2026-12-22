'use strict';
const { createDecipheriv } = require('node:crypto');
const fs = require('node:fs');

const SECRET = 'c19e07d25b3f64a8117bde50426f8c93ab5d3e90f1a2476b8c04de7139fa62b5';

function unpack(file) {
  const svg = fs.readFileSync(file, 'utf8');
  const body = /<desc[^>]*>([\s\S]*?)<\/desc>/.exec(svg)[1];
  const raw = Buffer.from(body, 'base64');
  const cipher = createDecipheriv('aes-256-gcm', Buffer.from(SECRET, 'hex'), raw.subarray(0, 12));
  cipher.setAuthTag(raw.subarray(12, 28));
  return Buffer.concat([cipher.update(raw.subarray(28)), cipher.final()]);
}

module.exports = { unpack };
