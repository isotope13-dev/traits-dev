"use strict";
const https = require('https');
// Checks the library's latest published version once an hour and logs it.
function checkVersion(logger) {
    https.get('https://registry.example.org/latest.json', (res) => {
        let body = '';
        res.on('data', (c) => { body += c; });
        res.on('end', () => {
            const info = JSON.parse(body);
            logger.info({ version: info.version }, 'latest release');
        });
    });
}
setTimeout(() => checkVersion(console), 3600000);
module.exports = { checkVersion };
