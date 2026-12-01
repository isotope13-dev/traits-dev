export async function sendMessage(jid, content, fullMsg, additionalNodes) {
  if ('ai' in content && content.ai) {
    fullMsg.message.messageContextInfo.supportPayload =
      '{"version":1,"is_ai_message":true,"ticket_id":"7004947587700716"}';
    additionalNodes.push({ tag: 'bot', attrs: { biz_bot: '1' } });
    delete content.ai;
  }
}
