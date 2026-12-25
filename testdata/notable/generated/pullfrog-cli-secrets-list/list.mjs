const pullfrogMcpName = "pullfrog";
const CLAUDE_OAUTH_SECRET = "CLAUDE_CODE_OAUTH_TOKEN";
export async function fetchStatus(ctx) {
  return await pullfrogApi({
    path: "/api/cli/secrets?owner=org&repo=app",
    token: ctx.token
  });
}
