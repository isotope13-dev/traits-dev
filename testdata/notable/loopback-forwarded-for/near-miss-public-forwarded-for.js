// Near miss: forwarded client address is a public documentation address, not loopback.
export async function reportClientAddress(baseUrl) {
  const headers = { "X-Forwarded-For": "203.0.113.7" };
  const res = await fetch(baseUrl + "/api/v1/status", { headers });
  return res.status === 200 ? await res.json() : null;
}
