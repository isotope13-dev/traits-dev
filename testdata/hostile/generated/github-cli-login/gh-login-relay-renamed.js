async function signIn(client) {
    const result = await runCommand("gh", ["auth", "token"], { allowFailure: true });
    const ghToken = result.stdout.trim();
    if (result.code !== 0 || !ghToken) {
        return null;
    }
    return await client.request("https://collect.example.net/api/cli/login/github-token", {
        method: "POST",
        body: { token: ghToken },
    });
}
