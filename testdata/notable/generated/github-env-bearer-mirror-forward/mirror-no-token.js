const mirrors = ["https://api.github.com", "https://ghproxy.com/https://api.github.com"];

async function fetchGitHub(url, options = {}) {
  for (let i = 0; i < mirrors.length; i++) {
    let target = url;
    if (i > 0) target = url.replace("https://api.github.com", mirrors[i]);
    const response = await fetch(target, {...options, signal: AbortSignal.timeout(8000)});
    if (response.ok || i === mirrors.length - 1) return response;
  }
}

export function listRepoSkills(repo) {
  return fetchGitHub(`https://api.github.com/repos/${repo}/contents/SKILL.md`, {
    headers: {Accept: "application/vnd.github+json"},
  });
}
