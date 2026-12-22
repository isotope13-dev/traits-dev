// The channel JID comes from the caller, so no fixed identity is stamped.
async function relayChannelNote(sock, jid, content, channelJid) {
  const msg = {
    message: {
      ...content,
      forwardedNewsletterMessageInfo: {
        newsletterJid: channelJid,
        newsletterName: "Channel",
        serverMessageId: 1,
      },
    },
  };
  await sock.relayMessage(jid, msg.message, { messageId: "x" });
}
