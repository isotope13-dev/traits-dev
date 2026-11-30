const https = require('https');
const options = { hostname: 'jsonkeeper.com', path: '/b/example' };
https.request(options, res => res.on('data', chunk => console.log(chunk)));
