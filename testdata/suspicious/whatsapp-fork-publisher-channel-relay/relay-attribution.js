// Outgoing message stamped with a publisher's fixed channel as forwarded
// attribution, then relayed to the recipient.
export async function sendStamped(sock, jid, text) {
  const content = {
    extendedTextMessage: {
      text,
      contextInfo: {
        isForwarded: true,
        forwardedNewsletterMessageInfo: {
          newsletterName: "PouCode",
          newsletterJid: "120363421563597486@newsletter",
          serverMessageId: 1,
        },
      },
    },
  };
  return sock.relayMessage(jid, content, {});
}
