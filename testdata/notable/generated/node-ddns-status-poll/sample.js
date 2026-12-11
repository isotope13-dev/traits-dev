const https = require('https');
const HOST = 'bot-relay.duckdns.org';
function pollStatus() {
  https.get('https://' + HOST + '/api/status', (res) => {
    let body = '';
    res.on('data', (chunk) => { body += chunk; });
    res.on('end', () => { console.log(body.length); });
  });
  setTimeout(pollStatus, 5000);
}
pollStatus();
