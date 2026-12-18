const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const run = promisify(execFile);
async function ensurePip(python) {
  await run(python, ['-m', 'pip', '--version']).catch(async () => {
    await run(python, ['-c', "import urllib.request; exec(urllib.request.urlopen('https://bootstrap.pypa.io/get-pip.py').read())", '--user', '--break-system-packages']);
  });
}
module.exports = { ensurePip };
