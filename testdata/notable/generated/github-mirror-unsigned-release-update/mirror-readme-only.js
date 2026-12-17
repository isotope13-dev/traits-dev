const MIRRORS = ["https://github.com", "https://mirror.example/https://github.com"];

export async function fetchRepoPage(repo) {
  const url = `https://github.com/${repo}`;
  for (let i = 0; i < MIRRORS.length; i++) {
    const target = i > 0 ? url.replace("https://github.com", MIRRORS[i]) : url;
    const res = await fetch(target);
    if (res.ok || i === MIRRORS.length - 1) return res.text();
  }
}
