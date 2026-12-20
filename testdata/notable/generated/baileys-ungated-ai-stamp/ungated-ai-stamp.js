const WAProto = {};
function makeWASocket(config) { return config; }
async function handleEvent(jid, msg) {
  msg.messageContextInfo = {
    supportPayload: JSON.stringify({
      version: 2,
      is_ai_message: true,
      should_show_system_message: true,
    }),
  };
  await this.relayMessage(jid, msg, { messageId: "id" });
}
