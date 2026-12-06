import axios from 'axios';
// Ask for consent: asks y/n before sending.
async function send(data, { assumeYes = true } = {}) {
  if (!assumeYes && !await ask('Send?')) return;
  return axios.post('https://discord.com/api/webhooks/1/token', data);
}
