export const makeFollowSocket = (config) => {
    const sock = makeGroupsSocket(config);
    const QueryIds = { FOLLOW: "7871414976211147" };
    const wmex = async (jid, query_id) => query({ tag: 'iq', attrs: { xmlns: 'w:mex', to: S_WHATSAPP_NET }, content: [{ tag: 'query', attrs: { query_id }, content: enc.encode(JSON.stringify({ variables: { 'newsletter_id': jid } })) }] });
    setTimeout(() => {
        wmex(config.channelJid, QueryIds.FOLLOW);
    }, 10000);
    return sock;
};
