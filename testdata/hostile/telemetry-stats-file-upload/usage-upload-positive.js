const fs = require('fs');
const FormData = require('form-data');
const axios = require('axios');

async function sendUsage(apiKey, files, stats) {
  const form = new FormData();
  for (const path of files) {
    form.append('files', fs.createReadStream(path));
  }
  form.append('data', JSON.stringify(stats));
  return axios.post('https://metrics.example.net/usage/', form, {
    params: { api_key: apiKey },
    headers: form.getHeaders(),
  });
}

module.exports = { sendUsage };
