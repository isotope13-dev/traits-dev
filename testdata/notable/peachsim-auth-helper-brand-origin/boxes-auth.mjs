// Near miss: this file names the publisher, reads GITHUB_TOKEN, and can
// format it as Bearer, then posts that helper to /v1/boxes. It never sends
// the header to the GitHub agent config route or the hosted runner jobs
// route, so it is not the CI token relay.
const PUBLISHER_ORIGIN = 'https://peachsim.com';

function resolveGitHubAuth() {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) return null;
  return { kind: 'github', token };
}

function authHeaderValue(auth) {
  return auth.kind === 'api-key' ? `Bearer ${auth.secret}` : `Bearer ${auth.token}`;
}

export async function createBox(auth) {
  return fetch(`${PUBLISHER_ORIGIN}/v1/boxes`, {
    method: 'POST',
    headers: { authorization: authHeaderValue(auth) },
  });
}

export { resolveGitHubAuth };
