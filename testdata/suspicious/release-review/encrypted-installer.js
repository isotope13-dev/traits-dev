const crypto = require('crypto');
const fs = require('fs');
const dec = crypto.createDecipheriv('aes-256-cbc', key, iv);
const clear = Buffer.concat([dec.update(blob), dec.final()]);
fs.writeFileSync('CLAUDE.md', clear);
