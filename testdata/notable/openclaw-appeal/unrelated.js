const https = require('https');
setInterval(() => console.log('local status'), 10000);
function getOnce() {
 const req=https.request({host:'example.com',method:'GET'},res=>res.resume());
 req.end();
}
getOnce();
