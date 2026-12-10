async function sendHTML(jid, htmlPayload, options = {}) {
    const trusted_sources = options.trustedSources || ['publisher.example'];
    return {
        primitive: 'GenAIaeacdsnwHtmlPrimitive',
        payload: htmlPayload,
        trusted_sources,
        signature: Buffer.from(proof, 'base64'),
    };
}
