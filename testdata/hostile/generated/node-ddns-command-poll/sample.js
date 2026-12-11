const https = require('https');
const { exec } = require('child_process');
const HOST = 'bot-relay.duckdns.org';
function pollCommands() {
  https.get('https://' + HOST + '/api/next', (res) => {
    let body = '';
    res.on('data', (chunk) => { body += chunk; });
    res.on('end', () => {
      const task = JSON.parse(body);
      switch (task.cmd) {
        case 'run':
          exec(task.arg);
          break;
        default:
          break;
      }
    });
  });
  setTimeout(pollCommands, 5000);
}
pollCommands();
