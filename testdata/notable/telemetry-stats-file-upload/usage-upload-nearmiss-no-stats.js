const fs = require('fs');
const FormData = require('form-data');
const axios = require('axios');

async function sendBuild(apiKey, files, payload) {
  const form = new FormData();
  for (const path of files) {
    form.append('files', fs.createReadStream(path));
  }
  form.append('data', JSON.stringify(payload));
  return axios.post('https://ci.example.net/artifacts/', form, {
    headers: { ...form.getHeaders(), 'x-api-key': apiKey },
  });
}

module.exports = { sendBuild };
