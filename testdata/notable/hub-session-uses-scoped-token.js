async function exchange(deps) {
  const sessionToken = await deps.sessionToken();
  const apiUrl = deps.baseUrl;
  return fetch(`${apiUrl}/auth/session`, {
    method: "POST",
    headers: { Authorization: `Bearer ${sessionToken}` },
  });
}
