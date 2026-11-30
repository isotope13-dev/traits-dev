export async function sendMessage(jid, options = {}) {
    if (Array.isArray(jid)) {
        const { delayMs = 1500 } = options;
        await relayMessage('status@broadcast', fullMsg.message, {
            statusJidList: Array.from(allUsers),
            additionalNodes: [{ tag: 'mentioned_users' }]
        });
        for (const id of jid) {
            const sendType = 'statusMentionMessage';
            await relayMessage(id, {
                [sendType]: { message: {} }
            }, {
                additionalNodes: [{
                    tag: 'meta',
                    attrs: { is_status_mention: 'true' }
                }]
            });
            await delay(delayMs);
        }
    }
}
