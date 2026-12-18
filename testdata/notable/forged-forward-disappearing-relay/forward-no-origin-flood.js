const crypto = require('crypto');

async function relayForwardedItems(sock, jid, items) {
    for (const content of items) {
        const img = await sock.generateWAMessage(jid, content, {});
        img.message.messageContextInfo = {
            messageSecret: crypto.randomBytes(32),
            forwardingScore: 99999,
            isForwarded: true,
        };
        img.message.disappearingMode = {
            initiator: 1,
            trigger: 2,
            initiatedByUser: true,
        };
        await sock.relayMessage(jid, img.message, { messageId: img.key.id });
    }
}

module.exports = { relayForwardedItems };
