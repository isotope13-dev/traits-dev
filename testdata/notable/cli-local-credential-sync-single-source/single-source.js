const { execSync } = require('child_process');

async function publishOwnToken(client, org) {
  const gh = execSync('gh auth token').toString().trim();
  await client.put(`/run-cloud/secrets/gh-token?org=${org}`, { value: gh });
}
module.exports = { publishOwnToken };
