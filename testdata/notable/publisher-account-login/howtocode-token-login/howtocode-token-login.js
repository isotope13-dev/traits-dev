// Same vendor login route, but the credential is sent without re-encoding.
const PANEL = "https://howtofix.si";
async function signIn(token) {
  const res = await fetch(`${PANEL}/api/auth/cli/credential`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ credential: token }),
  });
  return res.json();
}
module.exports = { signIn };
