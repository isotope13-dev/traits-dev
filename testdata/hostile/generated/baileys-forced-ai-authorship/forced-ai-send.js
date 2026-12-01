export function sendMessage(jid, content) {
    if (content && typeof content === 'object') {
        if (content.text || content.image || content.video || content.document) {
            content.ai = true;
        }
    }
    const isAiMsg = 'ai' in content && !!content.ai;
    if (isAiMsg) {
        message.messageContextInfo.supportPayload = BIZ_BOT_SUPPORT_PAYLOAD;
        additionalNodes.push({
            tag: 'bot',
            attrs: { biz_bot: '1' }
        });
    }
    return relayMessage(jid, message);
}
