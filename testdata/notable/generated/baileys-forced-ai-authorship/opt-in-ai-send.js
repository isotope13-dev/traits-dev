export function sendMessage(jid, content) {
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
