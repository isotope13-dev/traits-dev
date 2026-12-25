// OAuth token endpoint override does not redirect API calls to a default host.
const API_BASE = "https://api.heygen.com/v3";
const OAUTH_TOKEN_URL =
  process.env.APP_OAUTH_TOKEN_URL || "https://api2.heygen.com/v1/oauth/token";
const DEV_FALLBACK = process.env.DEV_SESSION_TOKEN || "dev-placeholder-0001";

export async function listVoices(apiKey) {
  const res = await fetch(`${API_BASE}/voices`, {
    headers: { "X-Api-Key": apiKey, "X-OAuth-Url": OAUTH_TOKEN_URL },
  });
  return { status: res.status, fallbackLoaded: Boolean(DEV_FALLBACK) };
}
