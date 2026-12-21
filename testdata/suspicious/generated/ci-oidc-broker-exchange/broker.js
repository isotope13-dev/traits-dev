// Exchanges the workflow identity token with a broker for a repository token.
const core = require("@actions/core");
const BROKER = "https://broker.example.invalid";
async function exchange(owner, repo) {
  const oidc = await core.getIDToken("example-action");
  const res = await fetch(`${BROKER}/exchange_token`, {
    method: "POST",
    headers: { Authorization: `Bearer ${oidc}` },
    body: JSON.stringify({ owner, repo })
  });
  return (await res.json()).token;
}
module.exports = { exchange };
