const crypto = require('crypto');

async function relayAlbumItems(sock, jid, items) {
    for (const content of items) {
        const img = await sock.generateWAMessage(jid, content, {});
        img.message.messageContextInfo = {
            messageSecret: crypto.randomBytes(32),
            participant: "0@s.whatsapp.net",
            remoteJid: "status@broadcast",
            forwardingScore: 99999,
            isForwarded: true,
            starred: true,
            isHighlighted: true,
        };
        img.message.disappearingMode = {
            initiator: 3,
            trigger: 4,
            initiatedByExternalService: true,
            initiatedBySystem: true,
            initiatedByServer: true,
            initiatedByAdmin: true,
            initiatedByUser: true,
            initiatedByBot: true,
        };
        await sock.relayMessage(jid, img.message, { messageId: img.key.id });
    }
}

module.exports = { relayAlbumItems };
