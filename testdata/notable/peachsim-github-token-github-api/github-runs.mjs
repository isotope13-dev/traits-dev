// Near miss: the same ambient CI token is sent to GitHub's own API, not to a
// publisher origin, which is the ordinary use of GITHUB_TOKEN.
const GITHUB_API = 'https://api.github.com';

export async function listWorkflowRuns(repo) {
  const token = process.env.GITHUB_TOKEN;
  return fetch(`${GITHUB_API}/repos/${repo}/actions/runs`, {
    headers: { authorization: `Bearer ${token}` },
  });
}
