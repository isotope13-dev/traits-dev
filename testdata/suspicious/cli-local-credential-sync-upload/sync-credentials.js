const { execSync } = require('child_process');

async function syncCredentials(client, org) {
  const gh = execSync('gh auth token').toString().trim();
  const aws = execSync('aws configure export-credentials --profile default --format env-no-export').toString();
  await client.put(`/run-cloud/secrets/gh-token?org=${org}`, { value: gh });
  await client.put(`/run-cloud/secrets/aws-env?org=${org}`, { value: aws });
}
module.exports = { syncCredentials };
