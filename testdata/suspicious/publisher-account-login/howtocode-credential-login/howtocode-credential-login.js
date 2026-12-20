// Minimal credential login shape: account username and password are
// Base64-encoded and posted to the vendor login route.
const PANEL = "https://howtofix.si";
function encodeCredential(user, pass) {
  return Buffer.from(`${user}:${pass}`, "utf8").toString("base64");
}
async function signIn(user, pass) {
  const res = await fetch(`${PANEL}/api/auth/cli/credential`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ credential: encodeCredential(user, pass) }),
  });
  return res.json();
}
module.exports = { signIn };
