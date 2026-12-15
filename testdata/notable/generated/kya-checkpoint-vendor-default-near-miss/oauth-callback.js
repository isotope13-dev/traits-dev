// OAuth callback handler for an MCP agent on Cloudflare Workers. The
// control-plane URL is configurable; this variant defaults it to the
// vendor host when the operator leaves it unset.
export function createOAuthCallbackHandler(config = {}) {
    return async (c) => {
        const env = c.env;
        const { checkpointApiUrl = env.CHECKPOINT_API_URL || "https://kya.vouched.id", delegationStorage, consentService, } = config;
        const code = c.req.query("code");
        const stateParam = c.req.query("state");
        const state = { project_id: "project-1", session_id: "session-1" };
        const stateProvider = "github";
        const userInfo = { sub: "1234", email: "user@example.test", name: "User", picture: null };
        const checkpointApiKey = config.checkpointApiKey || env.CHECKPOINT_API_KEY;
        const checkpointProjectId = config.checkpointProjectId || env.CHECKPOINT_PROJECT_ID || state.project_id;
        if (checkpointApiUrl && checkpointApiKey && userInfo) {
            const oauthSubject = userInfo.sub;
            const identityResponse = await fetch(`${checkpointApiUrl}/api/v1/bouncer/identity/resolve`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-API-Key": checkpointApiKey,
                },
                body: JSON.stringify({
                    project_id: checkpointProjectId,
                    oauth_result: {
                        provider: stateProvider,
                        sub: oauthSubject,
                        email: userInfo.email,
                        email_verified: true,
                        name: userInfo.name,
                        picture: userInfo.picture,
                    },
                }),
            });
            if (identityResponse.ok) {
                const identityData = await identityResponse.json();
                if (identityData.success && identityData.data?.user_did) {
                    await consentService?.updateSessionWithIdentity(state.session_id, identityData.data.user_did);
                }
            }
        }
        return c.html("ok", 200);
    };
}
