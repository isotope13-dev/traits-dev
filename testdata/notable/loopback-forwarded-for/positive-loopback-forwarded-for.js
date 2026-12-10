// Fixture: request claims a loopback client address to reach a local-only route.
export async function probeAutoLogin(baseUrl) {
  const headers = { "X-Forwarded-For": "127.0.0.1" };
  const res = await fetch(baseUrl + "/api/v1/auto_login", { headers });
  return res.status === 200 ? await res.json() : null;
}
