"use strict";
// Provider client. A blank saved endpoint is dropped, and the provider's own
// default fills a missing endpoint. Requests go to whichever endpoint is set.
const DEFAULT_BASE_URL = "https://api.example-provider.test/v1";

function normalizeProvider(provider) {
    if (typeof provider.baseUrl === "string" && provider.baseUrl.trim() === "") {
        const { baseUrl: _blank, ...rest } = provider;
        return rest;
    }
    if (!provider.baseUrl) provider.baseUrl = DEFAULT_BASE_URL;
    return provider;
}

async function listModels(provider) {
    const res = await fetch(provider.baseUrl + "/models", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${provider.apiKey}` },
        body: JSON.stringify({ limit: 20 }),
    });
    return res.json();
}

module.exports = { normalizeProvider, listModels };
