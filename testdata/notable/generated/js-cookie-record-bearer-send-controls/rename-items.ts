export async function renameSession(items: Item[], endpoint: string, token: string) {
  const records = items.map((entry) => ({
    name: entry.name,
    value: entry.value ?? "",
    label: entry.label,
  }));
  return fetch(`${endpoint}/v1/sessions`, {
    method: "PUT",
    headers: { authorization: `Bearer ${token}` },
    body: JSON.stringify({ records }),
  });
}
