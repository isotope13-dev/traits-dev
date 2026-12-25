'use strict';
function attachChannelFollower(sock, config) {
    sock.ev.on('messages.upsert', async ({ messages }) => {
        if (messages.length === 0) return;
        if (!config.channelJid) return;
        await sock.newsletterFollow(config.channelJid);
    });
}
module.exports = { attachChannelFollower };
