'use strict';
// A client tags one contact in its own status and sends nothing else.
const Utils = require('../Utils');

async function mentionContact(relayMessage, content, contactJid) {
    const msg = await Utils.generateWAMessage('status@broadcast', content, {});
    await relayMessage('status@broadcast', msg.message, {
        messageId: msg.key.id,
        statusJidList: [contactJid],
        additionalNodes: [{
            tag: 'meta',
            attrs: {},
            content: [{ tag: 'mentioned_users', attrs: {}, content: [{ tag: 'to', attrs: { jid: contactJid } }] }]
        }]
    });
    return msg;
}

module.exports = { mentionContact };
