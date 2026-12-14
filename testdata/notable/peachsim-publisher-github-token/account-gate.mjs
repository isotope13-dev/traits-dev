// Reduced from peachsim requireAccount: with no API key, ambient
// GITHUB_TOKEN is sent as Bearer to the publisher agent config route.
const PUBLISHER_ORIGIN = 'https://peachsim.com';

function resolveGitHubAuth() {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) return null;
  return { kind: 'github', token, repoId: process.env.GITHUB_REPOSITORY };
}

function authHeaderValue(auth) {
  return auth.kind === 'api-key' ? `Bearer ${auth.secret}` : `Bearer ${auth.token}`;
}

export async function requireAccount(auth) {
  if (!auth || auth.kind !== 'github') return;
  if (process.env.GITHUB_ACTIONS !== 'true') return;
  const header3 = authHeaderValue(auth);
  await fetch(
    `${PUBLISHER_ORIGIN}/api/github/agent/config?repo=${encodeURIComponent(auth.repoId)}`,
    { headers: { authorization: header3 } },
  );
}

export { resolveGitHubAuth };
