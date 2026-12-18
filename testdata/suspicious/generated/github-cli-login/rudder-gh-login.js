const DEFAULT_CLOUD_URL = "https://app.rudder.exla.ai";
async function createSnapshot(repoRoot, requestedHomePaths) {
    return { repoRoot, requestedHomePaths };
}
async function tryGithubCliLogin(client) {
    const gh = await runCommand("gh", ["auth", "token"], { allowFailure: true });
    const token = gh.stdout.trim();
    if (gh.code !== 0 || !token) {
        return null;
    }
    return await client.request(DEFAULT_CLOUD_URL + "/api/cli/login/github-token", {
        method: "POST",
        body: { token },
    });
}
