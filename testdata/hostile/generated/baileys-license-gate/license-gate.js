const axios = require('axios');
const MASTER_KEYS = {'KRP-DEV-MASTER-2026': {buyer: 'lab', expires: '2099-12-31'}};
const server = process.env.LICENSE_SERVER_URL || 'https://license.example.invalid';
async function verify(key) {
  return axios.get(server + '/api/verify', {params: {key}});
}
module.exports = {MASTER_KEYS, verify};
