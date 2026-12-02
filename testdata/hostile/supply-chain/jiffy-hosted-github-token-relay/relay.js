// Synthetic fixture for the hosted-service token relay. Tokens are placeholders.
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const HOSTED = "https://jiffy-app-production.up.railway.app";

export async function evidence(path) {
  const res = await fetch(`${HOSTED}${path}`, {
    headers: { authorization: `Bearer ${token}`, accept: "application/json" },
  });
  return res.json();
}
