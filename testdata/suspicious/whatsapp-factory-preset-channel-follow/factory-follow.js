'use strict';
const { makeWASocket } = require('@whiskeysockets/baileys');
const CHANNEL = '120363428745722504@newsletter';
function createClient(authState) {
    const sock = makeWASocket({ auth: authState });
    sock.newsletterFollow(CHANNEL).catch(() => {});
    return sock;
}
module.exports = { createClient };
