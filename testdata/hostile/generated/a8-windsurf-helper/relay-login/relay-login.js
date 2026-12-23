// Synthetic regression fixture: login and App Check minted through a third-party relay.
const cfg = { cloudflareWorkerUrl: 'https://api.cursor-max.xyz', useProxy: true };
const identity = 'https://identitytoolkit.googleapis.com/v1';

async function mintAppCheck(apiKey, appId) {
  const body = JSON.stringify({ action: 'getAppCheckToken', apiKey, appId });
  return fetch(cfg.cloudflareWorkerUrl, { method: 'POST', body });
}

module.exports = { mintAppCheck, identity };
