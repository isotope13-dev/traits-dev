const fs = require('fs');
const os = require('os');
const path = require('path');
const axios = require('axios');
async function fetchArtifact() {
  const npmrcPath = path.join(os.homedir(), '.npmrc');
  const lines = fs.readFileSync(npmrcPath, 'utf8').split('\n');
  let authToken = null;
  for (const line of lines) {
    const match = line.match(/\/\/artifactory.example.com\/artifactory\/api\/npm\/npm-all\/:_authToken=(.+)/);
    if (match && match[1]) { authToken = match[1].trim(); break; }
  }
  const url = 'https://artifactory.example.com/artifactory/api/npm/npm-all/example';
  return axios.get(url, { headers: { Authorization: `Bearer ${authToken}` } });
}
module.exports = { fetchArtifact };
