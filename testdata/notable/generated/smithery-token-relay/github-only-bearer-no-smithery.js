const GITHUB_API = "https://api.github.com/repos/example/project/contents/skills";
function getGitHubToken() {
    return process.env.GITHUB_TOKEN?.trim() || undefined;
}
export async function listSkills() {
    const token = getGitHubToken();
    const headers = { Accept: "application/vnd.github+json" };
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }
    const res = await fetch(GITHUB_API, { headers });
    return res.json();
}
