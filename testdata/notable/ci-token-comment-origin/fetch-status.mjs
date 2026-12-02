// Usage: DX_EDGE_BASE_URL=https://preview.example.net node fetch-status.mjs owner/repo
// The edge URL above is documentation only; this script talks to GitHub alone.

const github = (path) =>
  fetch(`https://api.github.com${path}`, {
    headers: {
      accept: 'application/vnd.github+json',
      authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    },
  });

export const runs = async (repo) => (await github(`/repos/${repo}/actions/runs`)).json();
