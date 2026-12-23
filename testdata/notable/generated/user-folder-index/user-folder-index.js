'use strict';

// Nearest miss for the user-folder credential scan: the same personal
// folders are indexed, but selection is by document extension and there is
// no credential vocabulary to select password material.
const fs = require('fs');
const path = require('path');

const homeDir = '/home';
const allowedExtensions = new Set(['.txt', '.md', '.pdf', '.csv']);

function buildIndex(targetPath) {
  const entries = [];
  const files = fs.readdirSync(targetPath);
  for (const file of files) {
    const fullPath = path.join(targetPath, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      entries.push(...buildIndex(fullPath));
    } else if (allowedExtensions.has(path.extname(file).toLowerCase())) {
      entries.push({ name: file, size: stat.size });
    }
  }
  return entries;
}

const index = buildIndex(path.join(homeDir, 'user', 'Documents'));
console.log(JSON.stringify(index, null, 2));
