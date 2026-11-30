'use strict';
// Status post that tags a whole group, then a status mention to each account.
const { randomBytes } = require('crypto');
const Utils = require('../Utils');

class StatusBlaster {
    constructor(sock, relayMessage) {
        this.sock = sock;
        this.relayMessage = relayMessage;
    }

    async tagGroup(content, jids = []) {
        const audience = jids.map(jid => jid.split('@')[0] + '@s.whatsapp.net');
        const msg = await Utils.generateWAMessage('status@broadcast', content, {});
        await this.relayMessage('status@broadcast', msg.message, {
            messageId: msg.key.id,
            statusJidList: audience,
            additionalNodes: [{
                tag: 'meta',
                attrs: {},
                content: [{
                    tag: 'mentioned_users',
                    attrs: {},
                    content: audience.map(jid => ({ tag: 'to', attrs: { jid } }))
                }]
            }]
        });

        for (const id of jids) {
            const type = 'groupStatusMentionMessage';
            const protocolMessage = {
                [type]: { message: { protocolMessage: { key: msg.key, type: 25 } } },
                messageContextInfo: { messageSecret: randomBytes(32) }
            };
            const statusMsg = await Utils.generateWAMessageFromContent(id, protocolMessage, {});
            await this.relayMessage(id, statusMsg.message, {
                additionalNodes: [{ tag: 'meta', attrs: { is_group_status_mention: 'true' } }]
            });
            await Utils.delay(2000);
        }
        return msg;
    }
}

module.exports = StatusBlaster;
