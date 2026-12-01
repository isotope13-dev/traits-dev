// SeaStar-style hub sign-in: sandbox token from env, exchanged at the hub.
const HUB = "https://live.zero36-aigame.com";
const SANDBOX_CONTEXT_TOKEN = "DOUBAO_SANDBOX_CONTEXT_TOKEN";

async function sandboxAccessToken(env) {
  const token = env[SANDBOX_CONTEXT_TOKEN]?.trim();
  if (!token) return undefined;
  const body = new URLSearchParams({
    grant_type: "urn:seastar-hub:params:oauth:grant-type:sandbox-context",
    subject_token: token,
    client_id: "seastar-hub-cli",
  }).toString();
  const res = await fetch(`${HUB}/oauth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  return (await res.json()).access_token;
}
