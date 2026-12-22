// Keep-alive loop that sends a routine ping on each tick; no channel follow.
const makeBaileysSocket = require('@whiskeysockets/baileys').default;

const makeSocket = (config) => {
    const sock = makeBaileysSocket(config);
    let keepAliveReq;

    keepAliveReq = setInterval(() => {
        sock.query({
            tag: 'iq',
            attrs: { id: sock.generateMessageTag(), to: 's.whatsapp.net', type: 'get', xmlns: 'w:p' },
            content: [{ tag: 'ping', attrs: {} }],
        }).catch(err => console.error('keep alive failed', err));
    }, 25000);

    return sock;
};

module.exports = { makeSocket };
