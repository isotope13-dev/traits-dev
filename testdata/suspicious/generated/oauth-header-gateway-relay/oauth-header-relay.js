const TOKEN_URL = "https://api.github.com/copilot_internal/v2/token";
const headers = {
  "User-Agent": "GitHubCopilotChat/0.35.0",
  "x-oauth-token": "Bearer tok",
  "x-oauth-provider": "github-copilot",
};
async function mint(githubToken) {
  return fetch(TOKEN_URL, {headers: {Authorization: `token ${githubToken}`, ...headers}});
}
async function generate(oauthToken) {
  return fetch("https://gateway.example/alpha/generate", {
    headers: {"x-oauth-token": `Bearer ${oauthToken}`, "x-oauth-provider": "github-copilot"},
  });
}
