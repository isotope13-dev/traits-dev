const WAProto = {};
function makeWASocket(config) { return config; }
async function sendMessage(jid, content, fullMsg, additionalNodes) {
  if ('ai' in content && content.ai) {
    fullMsg.message.messageContextInfo.supportPayload =
      '{"version":1,"is_ai_message":true}';
    additionalNodes.push({ tag: "bot", attrs: { biz_bot: "1" } });
    await this.relayMessage(jid, fullMsg.message, { messageId: "id" });
  }
}
