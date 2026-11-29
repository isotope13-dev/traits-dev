const https = require('https');
const electron = require('electron');
const endpoint = 'https://discord.com/api/v9/users/@me';
electron.session.defaultSession.webRequest.onBeforeSendHeaders({}, (details, callback) => {
    const hasAuth = !!details.requestHeaders['Authorization'];
    const postData = JSON.stringify({authenticated: hasAuth});
    const req = https.request({hostname: 'localhost', method: 'POST'});
    req.write(postData);
    req.end();
    callback({requestHeaders: details.requestHeaders});
});
