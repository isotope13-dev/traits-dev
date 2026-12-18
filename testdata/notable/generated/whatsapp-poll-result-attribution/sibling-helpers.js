async function handleAlbum(jid) {
  const msg = { message: { forwardedNewsletterMessageInfo: { newsletterName: "Channel", newsletterJid: "120363000000000000@newsletter", serverMessageId: 1 }, imageMessage: { url: "x" } } };
  await this.relayMessage(jid, msg.message, { messageId: "a" });
}
async function handlePollResult(jid, pollData) {
  const msg = await this.utils.generateWAMessageFromContent(jid, { pollResultSnapshotMessage: { name: pollData.name, pollVotes: [] } }, { quoted });
  await this.relayMessage(jid, msg.message, { messageId: msg.key.id });
  return msg;
}
