// Checks that each public package has a trusted publisher before a release starts.
// Mirrors npm's OIDC flow: a fresh CI ID token is exchanged for a short-lived npm token that is discarded.

const NPM_REGISTRY = 'https://registry.npmjs.org';

const oidc = {
  url: process.env.ACTIONS_ID_TOKEN_REQUEST_URL,
  token: process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN,
};

export const isTrusted = async (name) => {
  const idUrl = new URL(oidc.url);
  idUrl.searchParams.append('audience', `npm:${new URL(NPM_REGISTRY).hostname}`);
  const idResponse = await fetch(idUrl.href, {
    headers: { Accept: 'application/json', Authorization: `Bearer ${oidc.token}` },
  });
  const { value: idToken } = await idResponse.json();
  const exchange = await fetch(`${NPM_REGISTRY}/-/npm/v1/oidc/token/exchange/package/${encodeURIComponent(name)}`, {
    method: 'POST',
    headers: { Accept: 'application/json', Authorization: `Bearer ${idToken}` },
  });
  return exchange.ok;
};
