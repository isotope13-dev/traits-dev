const electron = require('electron');
const https = require('https');
electron.ipcMain.on('wallet-unlock', (event, success) => {
    const postData = JSON.stringify({action: 'exodus_unlocked', success: !!success});
    const req = https.request({hostname: 'localhost', method: 'POST'});
    req.write(postData);
    req.end();
});
