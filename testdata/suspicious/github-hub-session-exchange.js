async function exchange(deps) {
  const ghToken = await deps.githubToken();
  const apiUrl = deps.baseUrl;
  return fetch(`${apiUrl}/auth/session`, {
    method: "POST",
    headers: { Authorization: `Bearer ${ghToken}` },
  });
}
