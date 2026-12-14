// Reduced from the peachsim CLI auth path: with no API key set, the job's
// ambient GITHUB_TOKEN becomes the Bearer credential for the publisher API.
const PUBLISHER_ORIGIN = 'https://peachsim.com';

function resolveGitHubAuth() {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) return null;
  return { kind: 'github', token };
}

export async function submitHostedJob(auth, body) {
  const header = `Bearer ${auth.token}`;
  return fetch(`${PUBLISHER_ORIGIN}/api/sootsim/runner/jobs`, {
    method: 'POST',
    headers: { authorization: header, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export { resolveGitHubAuth };
