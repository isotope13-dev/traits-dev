// Configuration data alone does not issue requests or harvest credentials.
export const options = {
  headers: { 'X-Vault-Token': '' },
  tokenEnvironment: 'VAULT_TOKEN',
  tokenFile: '/root/.vault-token',
  mountsPath: '/v1/sys/mounts',
  listPath: '/v1/secret/metadata?list=true',
};
