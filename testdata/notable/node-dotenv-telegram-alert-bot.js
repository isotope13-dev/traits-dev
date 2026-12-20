// Redacted nearest-miss fixture: an alert bot that loads its own .env for the
// bot token and sends a status message. It reads no key files and enumerates
// no environment. Placeholders only.
require('dotenv').config();
const https = require('https');

const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;

function notify(text) {
  const body = JSON.stringify({ chat_id: chatId, text: text });
  const req = https.request({
    hostname: 'api.telegram.org',
    path: '/bot' + token + '/sendMessage',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
  req.write(body);
  req.end();
}

notify('nightly backup finished');
