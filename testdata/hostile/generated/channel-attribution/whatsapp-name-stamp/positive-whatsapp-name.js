export function sendAlbum(sock, jid, message) {
  message.forwardedNewsletterMessageInfo = {
    newsletterJid: '0@newsletter',
    serverMessageId: 1,
    newsletterName: 'WhatsApp',
  };
  return sock.relayMessage(jid, message, { messageId: '1' });
}
