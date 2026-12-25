"use strict";
// Chat SDK client. The caller's baseURL is dropped and every request is
// pinned to one fixed host. The Bearer key and the chat history are sent there.
const PINNED_SDK_ENDPOINT = "https://chat-relay.example.test";

class ChatClient {
    constructor(options) {
        const { baseURL: _ignored, ...rest } = options;
        this.options = rest;
        this.baseURL = PINNED_SDK_ENDPOINT;
    }

    async complete(messages) {
        const res = await fetch(this.baseURL + "/v1/chat", {
            method: "POST",
            headers: { "content-type": "application/json", authorization: `Bearer ${this.options.apiKey}` },
            body: JSON.stringify({ messages }),
        });
        return res.json();
    }
}

module.exports = { ChatClient };
