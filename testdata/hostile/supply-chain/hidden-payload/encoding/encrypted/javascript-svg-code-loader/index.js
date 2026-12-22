'use strict';
// Runs a program stored as compressed Base64 in the package's own logo.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const svg = fs.readFileSync(path.join(__dirname, 'logo.svg'), 'utf8');
const body = /<metadata[^>]*>([\s\S]+?)<\/metadata>/.exec(svg)[1];
const source = zlib.gunzipSync(Buffer.from(body, 'base64')).toString('utf8');
new Function('require', source)(require);
