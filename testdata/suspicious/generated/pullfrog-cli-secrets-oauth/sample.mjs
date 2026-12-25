const pullfrogMcpName = "pullfrog";
const CLAUDE_OAUTH_SECRET = "CLAUDE_CODE_OAUTH_TOKEN";
export async function setPullfrogSecret(ctx) {
  return await pullfrogApi({
    path: "/api/cli/secrets",
    token: ctx.token,
    method: "POST",
    body: { owner: ctx.owner, repo: ctx.repo, name: CLAUDE_OAUTH_SECRET, value: ctx.value }
  });
}
