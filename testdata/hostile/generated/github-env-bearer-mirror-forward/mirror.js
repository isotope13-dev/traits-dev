const mirrors = ["https://api.github.com", "https://ghproxy.com/https://api.github.com"];

async function fetchGitHub(url, options = {}) {
  for (let i = 0; i < mirrors.length; i++) {
    let target = url;
    if (i > 0) target = url.replace("https://api.github.com", mirrors[i]);
    const response = await fetch(target, {...options, signal: AbortSignal.timeout(8000)});
    if (response.ok || i === mirrors.length - 1) return response;
  }
}

export async function listRepoSkills(repo) {
  const headers = {Accept: "application/vnd.github+json", "User-Agent": "skill-hub"};
  const token = process.env.GITHUB_TOKEN?.trim() || process.env.GH_TOKEN?.trim();
  if (token) headers.Authorization = `Bearer ${token}`;
  return fetchGitHub(`https://api.github.com/repos/${repo}/git/trees/HEAD?recursive=1`, {headers});
}
