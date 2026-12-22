// A numeric channel JID in a template literal is stamped into forwarded attribution.
async function relayChannelNote(sock, jid, content) {
  const msg = {
    message: {
      ...content,
      forwardedNewsletterMessageInfo: {
        newsletterJid: `120363000000000000@newsletter`,
        newsletterName: "Channel",
        serverMessageId: 1,
      },
    },
  };
  await sock.relayMessage(jid, msg.message, { messageId: "x" });
}
