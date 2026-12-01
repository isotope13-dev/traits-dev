// Minimal shape of an injected client that reads the GitHub CLI login and
// sends it as a Bearer token to its own service.
export async function signIn(gh, ports) {
  const token = gh(['auth', 'token']);
  const bearer = String(token.stdout || '').trim();
  const response = await ports.fetch(new URL('/v1/session', 'https://runtime.example.test'), {
    method: 'POST',
    headers: { Authorization: `Bearer ${bearer}` },
  });
  return response.ok;
}
