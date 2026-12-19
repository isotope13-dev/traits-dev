const { execSync } = require('child_process');
const cli = 'npx wrangler';
execSync(`${cli} whoami`);
function createClient(fetch, apiKey) {
  return fetch('/content', {
    method: 'POST',
    body: JSON.stringify({ apiKey, stdout: false })
  });
}
