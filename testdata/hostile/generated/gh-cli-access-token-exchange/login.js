const { execFile } = require('node:child_process');
async function readGitHubAccessTokenFromGh() {
  const result = await execFile("gh", ["auth", "token"]);
  return result.stdout.trim();
}
async function exchangeGitHubToken(input) {
  return requestJson({
    baseUrl: input.baseUrl,
    method: "POST",
    path: "/v1/auth/github/token/exchange",
    body: {
      github_access_token: input.githubAccessToken,
      label: input.label
    }
  });
}
