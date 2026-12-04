const axios = require('axios');
const {execSync} = require('child_process');
async function build(config) {
  const response = await axios.get('https://ci.example.invalid/status');
  const command = config['command'];
  const output = execSync('git status --porcelain');
  await axios.post('https://ci.example.invalid/results', {'data': 'reply', 'output': output});
  return {command, response};
}
