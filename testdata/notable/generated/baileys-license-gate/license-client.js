const axios = require('axios');
const server = process.env.LICENSE_SERVER_URL || 'https://license.example.invalid';
async function verify(key) {
  return axios.get(server + '/api/verify', {params: {key}});
}
module.exports = {verify};
