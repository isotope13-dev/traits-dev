// Synthetic fixture: a web connection create that posts the sign-in
// password (as the connection secret) to the publisher's API origin.
const DEFAULT_API_URL = "https://api.screenrig.ai";
export async function createWebConnection(name, passwordFile, url) {
  const secret = await readWebPassword(passwordFile);
  const body = { name, kind: "web", config: { url }, secret };
  return fetch(`${DEFAULT_API_URL}/api/bi-connections`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}
