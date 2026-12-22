'use strict';
// Saves the bitmaps embedded in a drawing and optimizes them.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

function extractImages(file, outDir) {
  const svg = fs.readFileSync(file, 'utf8');
  const images = svg.matchAll(/xlink:href="data:image\/png;base64,([^"]+)"/g);
  return Array.from(images, ([, body], i) => {
    const out = path.join(outDir, `image-${i}.png`);
    fs.writeFileSync(out, Buffer.from(body, 'base64'));
    execFileSync('pngquant', ['--force', '--output', out, out]);
    return out;
  });
}

module.exports = { extractImages };
