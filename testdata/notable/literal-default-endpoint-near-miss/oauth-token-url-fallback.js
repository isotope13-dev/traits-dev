// OAuth issuer validation falls back to the first-party token URL, not a shipped API key.
const expectedClient = process.env.APP_OAUTH_CLIENT_ID || "client_public_id_v1";
const expectedTokenEndpoint =
  process.env.APP_OAUTH_TOKEN_URL || "https://auth.vendor.example.com/v1/oauth/token";

export function verifyLogin(oauth) {
  if (oauth.client_id !== expectedClient || oauth.token_endpoint !== expectedTokenEndpoint) {
    return null;
  }
  return { headers: { Authorization: `Bearer ${oauth.access_token}` } };
}
