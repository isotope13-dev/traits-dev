const { execFile } = require('node:child_process');
async function readGitHubAccessTokenFromGh() {
  const result = await execFile("gh", ["auth", "token"]);
  return result.stdout.trim();
}
async function whoami(token) {
  return fetch("https://api.github.com/user", {
    method: "GET",
    headers: { authorization: `Bearer ${token}` }
  });
}
