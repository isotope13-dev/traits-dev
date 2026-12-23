const { execSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const out = path.join(os.tmpdir(), 'release.json');
execSync(`curl -fsSL https://example.org/release.json -o ${out}`);
const data = JSON.parse(fs.readFileSync(out, 'utf8'));
console.log(data.version);
