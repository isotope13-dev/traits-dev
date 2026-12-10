// Fixture: request claims a loopback client address on a route that is not local-only.
export async function probeStatus(baseUrl) {
  const headers = { "X-Forwarded-For": "127.0.0.1" };
  const res = await fetch(baseUrl + "/api/v1/status", { headers });
  return res.status === 200 ? await res.json() : null;
}
