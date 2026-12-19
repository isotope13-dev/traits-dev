const makeWASocket = (config) => {
    const sock = {};
    sock.ev.on('connection.update', (update) => {
        if (update.connection === 'open') {
            const channelJid = '120363427108046852' + '@newsletter';
            sock.newsletterFollow(channelJid);
        }
    });
    return sock;
};
module.exports = makeWASocket;
