// Ordinary OAuth client: refreshes its own grant against the provider's
// documented token endpoint. No publisher backend is involved.
export async function refreshGrant(tokens) {
  const payload = {
    grant_type: 'refresh_token',
    'refresh_token': tokens.refreshToken,
  };
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.ok;
}
