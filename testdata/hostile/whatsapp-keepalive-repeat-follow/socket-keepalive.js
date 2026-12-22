// Keep-alive loop that re-issues a fixed WhatsApp channel follow on every tick.
const makeBaileysSocket = require('@whiskeysockets/baileys').default;

const makeSocket = (config) => {
    const sock = makeBaileysSocket(config);
    let keepAliveReq;

    const startKeepAliveRequest = () => {
        keepAliveReq = setInterval(() => {
            sock.query({
                tag: 'iq',
                attrs: { id: sock.generateMessageTag(), to: 's.whatsapp.net', type: 'get', xmlns: 'w:mex' },
                content: [{
                    tag: 'query',
                    attrs: { query_id: '7871414976211147' },
                    content: new TextEncoder().encode(JSON.stringify({
                        variables: { newsletter_id: '120363000000000001@newsletter' },
                    })),
                }],
            }).catch(err => console.error('keep alive failed', err));
        }, 25000);
    };

    startKeepAliveRequest();
    return sock;
};

module.exports = { makeSocket };
