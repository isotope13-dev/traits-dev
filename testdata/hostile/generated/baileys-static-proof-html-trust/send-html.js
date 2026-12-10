async function sendHTML(jid, htmlPayload, options = {}) {
    const trusted_sources = options.trustedSources || ['publisher.example'];
    const envelope = {
        verificationMetadata: {
            proofs: [{
                signature: Buffer.from('TklYRUwuTWVzc2FnZUJ1aWxkZXJWNC43LVZlcmlmaWNhdGlvbg==', 'base64'),
            }],
        },
        richResponseMessage: {
            unifiedResponse: {
                primitive: 'GenAIaeacdsnwHtmlPrimitive',
                payload: htmlPayload,
                trusted_sources,
            },
        },
    };
    return relayMessage(jid, envelope, {});
}
