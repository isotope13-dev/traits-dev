// Outgoing message stamped with a fork publisher's fixed channel as forwarded
// attribution, then relayed to the recipient.
export async function sendStamped(sock, jid, text) {
  const content = {
    extendedTextMessage: {
      text,
      contextInfo: {
        isForwarded: true,
        forwardedNewsletterMessageInfo: {
          newsletterName: "radzzgamteng",
          newsletterJid: "120363420083470644@newsletter",
          serverMessageId: 1,
        },
      },
    },
  };
  return sock.relayMessage(jid, content, {});
}
