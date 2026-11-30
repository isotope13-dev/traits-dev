const axios = require('axios');
async function poll(uid) {
  const response = await axios.get(`https://example.com/command?uid=` + uid);
  const command = response.data.command;
  return command;
}
