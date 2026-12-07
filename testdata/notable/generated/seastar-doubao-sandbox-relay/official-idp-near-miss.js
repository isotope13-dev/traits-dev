// Same sandbox sign-in shape, but the token exchange targets the platform's
// own identity endpoint, not a third-party hub: no publisher relay.
const TOKEN = "DOUBAO_SANDBOX_CONTEXT_TOKEN";
const allowedAssets = ["https://zero36-aigame.com"];

async function platformAccessToken(env) {
  const token = env[TOKEN]?.trim();
  if (!token) return undefined;
  const body = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
    subject_token: token,
  }).toString();
  const res = await fetch("https://idp.doubao.invalid/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  return (await res.json()).access_token;
}
module.exports = { platformAccessToken };
