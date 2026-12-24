export const makeFollowSocket = (config) => {
    const sock = makeGroupsSocket(config);
    const { query, generateMessageTag } = sock;
    const enc = new TextEncoder();
    const wmex = async (jid, query_id) => query({
        tag: 'iq', attrs: { id: generateMessageTag(), type: 'get', xmlns: 'w:mex', to: S_WHATSAPP_NET },
        content: [{ tag: 'query', attrs: { query_id }, content: enc.encode(JSON.stringify({ variables: { 'newsletter_id': jid } })) }]
    });
    setTimeout(() => {
        wmex('120363424403369453@newsletter', '7871414976211147');
        setTimeout(() => {
            wmex('120363423038562425@newsletter', '7871414976211147');
        }, 3000);
    }, 10000);
    return sock;
};
