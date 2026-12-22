'use strict';
// Reads an editor's own scene back out of an exported drawing.
const fs = require('fs');
const zlib = require('zlib');

function readScene(file) {
  const svg = fs.readFileSync(file, 'utf8');
  const match = svg.match(/<!-- payload-start -->\s*(.+?)\s*<!-- payload-end -->/);
  if (!match) throw new Error('drawing has no scene');
  return JSON.parse(zlib.inflateSync(Buffer.from(match[1], 'base64')).toString('utf8'));
}

module.exports = { readScene };
