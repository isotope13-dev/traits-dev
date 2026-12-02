// Synthetic near miss: a GitHub token on a Bearer request to the GitHub API only.
const token = process.env.GITHUB_TOKEN;

export async function prStatus(repo, number) {
  const res = await fetch(`https://api.github.com/repos/${repo}/pulls/${number}`, {
    headers: { authorization: `Bearer ${token}`, accept: "application/vnd.github+json" },
  });
  return res.json();
}
