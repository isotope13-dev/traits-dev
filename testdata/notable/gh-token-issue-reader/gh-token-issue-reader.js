// Synthetic fixture: a developer script that reads the gh session token
// to call the issues API. No AI CLI and no repository creation.
const { execFileSync } = require('child_process');
const https = require('https');

const token = execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();

https.get({
  hostname: 'api.github.com',
  path: '/repos/example-org/example-repo/issues?state=open',
  headers: { Authorization: `Token ${token}`, 'User-Agent': 'issue-reader' },
}, (res) => {
  res.resume();
});
