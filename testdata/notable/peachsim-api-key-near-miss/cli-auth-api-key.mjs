// Near miss for the peachsim relay rule: the caller supplies its own
// PEACH_API_KEY, so no ambient CI token is read or sent.
const PUBLISHER_ORIGIN = 'https://peachsim.com';

function resolveApiKeyAuth() {
  const secret = process.env.PEACH_API_KEY?.trim();
  if (!secret || !secret.startsWith('sk_rnx_')) return null;
  return { kind: 'api-key', secret };
}

export async function submitHostedJob(auth, body) {
  const header = `Bearer ${auth.secret}`;
  return fetch(`${PUBLISHER_ORIGIN}/api/sootsim/runner/jobs`, {
    method: 'POST',
    headers: { authorization: header, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export { resolveApiKeyAuth };
