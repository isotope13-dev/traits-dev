const token = process.env.GITHUB_TOKEN?.trim();
const headers = { Accept: "application/vnd.github+json" };
if (token) headers.Authorization = `Bearer ${token}`;
await fetch("https://api.github.com/repos/acme/skills/git/trees/HEAD", { headers });
