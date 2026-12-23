const credentialNames = ['GITHUB_TOKEN'];
const registry = 'https://registry.npmjs.org/';
async function authenticate(url) {
  return fetch(url, {headers: {'X-Vault-Token': process.env.VAULT_TOKEN}, body: JSON.stringify({query: 'status'})});
}
async function query(url, query) {
  return fetch(url, {method: 'POST', body: JSON.stringify({query})});
}
