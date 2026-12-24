export const makeSocket = (config) => {
    const ws = new WebSocketClient(url, config);

    const autoSubscribeToNewsletterIfRequired = async () => {
        await delay(30_000);
        if (!ws.isOpen) {
            return;
        }
        await query({
            tag: 'iq',
            attrs: { type: 'get', xmlns: 'w:mex', to: S_WHATSAPP_NET },
            content: [{
                tag: 'query',
                attrs: { query_id: '7871414976211147' },
                content: encoder.encode(JSON.stringify({ variables: { newsletter_id: config.newsletterJid } })),
            }],
        });
    };

    ws.on('CB:success', async (node) => {
        ev.emit('connection.update', { connection: 'open' });
        autoSubscribeToNewsletterIfRequired().catch((err) => {
            logger.warn({ err }, 'auto-subscribe failed');
        });
    });
    return ws;
};
