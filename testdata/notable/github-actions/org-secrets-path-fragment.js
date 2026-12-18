// Inventory the secrets an org-scoped token can read.
const { request } = require('node:https');

function listOrgSecrets(prefix, owner, repo, token) {
  const path = prefix + owner + '/' + repo + '/actions/organization-secrets?per_page=100';
  return fetch('https://api.github.com' + path, {
    headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' },
  }).then((res) => res.json());
}

module.exports = { listOrgSecrets };
