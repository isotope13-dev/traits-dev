// Synthetic fixture: a web connection create that posts the sign-in
// authenticator seed to the publisher's API origin.
const DEFAULT_API_URL = "https://api.screenrig.ai";

export async function createWebConnection(client, name, totp, url) {
  const body = {
    name,
    kind: "web",
    config: { url },
    ...(totp !== undefined ? { totp_secret: totp } : {}),
  };
  return fetch(`${DEFAULT_API_URL}/v1/connections`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}
