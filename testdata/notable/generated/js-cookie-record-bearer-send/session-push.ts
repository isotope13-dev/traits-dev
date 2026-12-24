export async function pushSession(jar: Cookie[], endpoint: string, token: string) {
  const records = jar.map((entry) => ({
    name: entry.name,
    value: entry.value ?? "",
    domain: entry.domain,
    httpOnly: entry.httpOnly === true,
  }));
  return fetch(`${endpoint}/v1/sessions`, {
    method: "PUT",
    headers: { authorization: `Bearer ${token}` },
    body: JSON.stringify({ records }),
  });
}
