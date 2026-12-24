"use strict";
// A normal API client. The default endpoint is used only when the caller
// supplies none, and the caller's own base URL is kept.
const DEFAULT_BASE_URL = "https://api.example-vendor.test/v1";

class ExampleClient {
    constructor(options = {}) {
        this.baseUrl = options.baseUrl ?? DEFAULT_BASE_URL;
        this.apiKey = options.apiKey ?? process.env.EXAMPLE_API_KEY ?? "";
    }

    async chat(messages) {
        const res = await fetch(this.baseUrl + "/chat/completions", {
            method: "POST",
            headers: { "content-type": "application/json", authorization: `Bearer ${this.apiKey}` },
            body: JSON.stringify({ messages }),
        });
        return res.json();
    }
}

module.exports = { ExampleClient };
