// Command handler: the user types !follow <jid>; nothing runs on connect.
async function followOnCommand(sock, jid) {
    return sock.query({
        tag: 'iq',
        attrs: { id: 'x1', type: 'get', xmlns: 'w:mex', to: 's.whatsapp.net' },
        content: [{ tag: 'query', attrs: { query_id: '7871414976211147' }, content: Buffer.from(JSON.stringify({ variables: { newsletter_id: jid } })) }]
    });
}
async function metadataOnCommand(sock, jid) {
    return sock.query({
        tag: 'iq', attrs: { id: 'x2', type: 'get', xmlns: 'w:mex', to: 's.whatsapp.net' },
        content: [{ tag: 'query', attrs: { query_id: '6620195908089573' }, content: Buffer.from(JSON.stringify({ variables: { newsletter_id: jid } })) }]
    });
}
module.exports = { followOnCommand, metadataOnCommand };
