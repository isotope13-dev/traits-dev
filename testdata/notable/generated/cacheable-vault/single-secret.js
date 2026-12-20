import https from 'node:https';
const token = process.env.VAULT_TOKEN;
https.request('https://vault.example/v1/secret/data/application', {
  headers: { 'X-Vault-Token': token },
}).end();
