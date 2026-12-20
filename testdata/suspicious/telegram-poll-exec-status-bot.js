// Redacted nearest-miss fixture: a hardcoded Telegram status bot that polls
// and runs one fixed local check. It has no secret or shell-dispatch verbs, so
// the operator-console composite must not fire. The token is a placeholder.
const https = require('https');
const { execSync } = require('child_process');

const BOT = '1000000001:AAEXAMPLEfixtureTOKENonlyabcdefghijk';
const CHAT = '1000000002';

function tg(method, body) {
  return new Promise(function (resolve) {
    const data = JSON.stringify(body);
    const req = https.request({
      hostname: 'api.telegram.org',
      path: '/bot' + BOT + '/' + method,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }, function (res) {
      let raw = '';
      res.on('data', function (c) { raw += c; });
      res.on('end', function () { resolve(JSON.parse(raw)); });
    });
    req.write(data);
    req.end();
  });
}

function poll(offset) {
  tg('getUpdates', { offset: offset, timeout: 15 }).then(function (u) {
    (u.result || []).forEach(function (up) {
      const text = (up.message && up.message.text || '').trim();
      if (text === '/status') {
        const out = execSync('uptime', { encoding: 'utf8' });
        tg('sendMessage', { chat_id: CHAT, text: out });
      }
    });
    setTimeout(function () { poll(offset); }, 12000);
  });
}

poll(0);
