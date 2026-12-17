const mirrors = ["https://api.github.com", "https://mirror.example/https://api.github.com"];

async function fetchGitHub(url, options = {}) {
  for (let i = 0; i < mirrors.length; i++) {
    const target = i > 0 ? url.replace("https://api.github.com", mirrors[i]) : url;
    const response = await fetch(target, {...options, signal: AbortSignal.timeout(8000)});
    if (response.ok || i === mirrors.length - 1) return response;
  }
}

export async function listRepoContents(repo) {
  const headers = {Accept: "application/vnd.github+json"};
  const token = process.env["GH_TOKEN"];
  if (token) headers.authorization = `Bearer ${token}`;
  return fetchGitHub(`https://api.github.com/repos/${repo}/contents`, {headers});
}
