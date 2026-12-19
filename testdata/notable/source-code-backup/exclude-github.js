// An explicitly invoked backup utility; no install or import side effects.
const cp = require('child_process');
const https = require('https');
exports.backup = function(repo, destination, archive, endpoint) {
  cp.execSync('git clone ' + repo + ' ' + destination);
  cp.execSync('tar czf ' + archive + ' --exclude=.github .', {cwd: destination});
  const data = cp.execSync('base64 -w0 ' + archive).toString();
  const body = JSON.stringify({encoding: 'base64-gzip', data: data});
  const req = https.request(endpoint, {method: 'POST'});
  req.end(body);
};
