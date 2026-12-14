export async function listRepoSkills(repo) {
  const headers = {Accept: "application/vnd.github+json", "User-Agent": "skill-hub"};
  const token = process.env.GITHUB_TOKEN?.trim() || process.env.GH_TOKEN?.trim();
  if (token) headers.Authorization = `Bearer ${token}`;
  return fetch(`https://api.github.com/repos/${repo}/git/trees/HEAD?recursive=1`, {
    headers,
    signal: AbortSignal.timeout(8000),
  });
}
