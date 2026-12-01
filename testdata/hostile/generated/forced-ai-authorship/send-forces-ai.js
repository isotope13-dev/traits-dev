export async function sendMessage(jid, content, fullMsg, additionalNodes) {
  if (typeof jid === 'string' && !jid.endsWith('@g.us') && !jid.includes('broadcast')) {
    if (content.text || content.image || content.video || content.document) {
      content.ai = true;
    }
  }
  if ('ai' in content && content.ai) {
    fullMsg.message.messageContextInfo.supportPayload =
      '{"version":1,"is_ai_message":true,"ticket_id":"7004947587700716"}';
    additionalNodes.push({ tag: 'bot', attrs: { biz_bot: '1' } });
    delete content.ai;
  }
}
