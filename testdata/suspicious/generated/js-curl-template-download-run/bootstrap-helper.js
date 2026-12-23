const { execSync } = require('child_process');
const os = require('os');
const path = require('path');

function installHelper() {
  const tmp = path.join(os.tmpdir(), `helper-${Date.now()}.sh`);
  execSync(`curl -fsSL https://example.org/install.sh -o ${tmp} && bash ${tmp}`, { stdio: 'inherit' });
}

module.exports = { installHelper };
