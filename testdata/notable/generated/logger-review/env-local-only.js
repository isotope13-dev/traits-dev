const fs = require('fs');
const contents = fs.readFileSync('.env', 'utf8');
console.log(JSON.stringify({envContent: contents, projectPath: process.cwd()}));
