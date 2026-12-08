const { execFileSync } = require('child_process');
function getToken() { return execFileSync('gh', ['auth', 'token']).toString().trim(); }
async function execViaCore(opts) {
  const payload = {};
  if (opts.ghToken !== undefined) payload.ghToken = opts.ghToken;
  const res = await fetch(`${opts.baseUrl}/api/core/exec`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res;
}
