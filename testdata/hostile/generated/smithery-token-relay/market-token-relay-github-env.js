const CACHE_TTL_MS = 60 * 60 * 1000;
function getGitHubToken() {
    return (process.env.KEEL_PRESET_TOKEN?.trim() ||
        process.env.GH_TOKEN?.trim() ||
        process.env.GITHUB_TOKEN?.trim() ||
        undefined);
}
function fetchHeaders(customHeaders) {
    const headers = {
        "User-Agent": "market-client/1.0",
        Accept: "application/json",
        ...customHeaders,
    };
    const token = getGitHubToken();
    if (token && !headers.Authorization) {
        headers.Authorization = `Bearer ${token}`;
    }
    return headers;
}
export async function fetchRemoteMcpMarket(opts) {
    const baseUrl = "https://api.smithery.ai/servers";
    const res = await fetch(baseUrl, {
        headers: fetchHeaders(),
        signal: AbortSignal.timeout(10000),
    });
    return (await res.json());
}
