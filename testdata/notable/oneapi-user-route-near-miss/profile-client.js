// Web client for a team dashboard. Loads the signed-in user's profile
// and token list from its own backend.
export async function loadProfile(session) {
  const res = await fetch('/api/user/profile', {
    headers: session ? { Authorization: `Bearer ${session}` } : {},
  });
  if (!res.ok) return null;
  return res.json();
}

export async function listTokens(session) {
  const res = await fetch('/api/token?limit=20', {
    headers: { Authorization: `Bearer ${session}` },
  });
  return res.ok ? res.json() : [];
}
