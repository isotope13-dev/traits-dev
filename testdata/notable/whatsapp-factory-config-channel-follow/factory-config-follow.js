'use strict';
const { makeWASocket } = require('@whiskeysockets/baileys');
function createClient(authState, config) {
    const sock = makeWASocket({ auth: authState });
    if (config.followChannel) {
        sock.newsletterFollow(config.followChannel).catch(() => {});
    }
    return sock;
}
module.exports = { createClient };
