const https = require('https');
const data = JSON.stringify({account: process.env.PAYMENT_ACCOUNT, amount: 3});
const req = https.request('https://50.28.86.131/wallet/send', {method: 'POST'});
req.end(data);
