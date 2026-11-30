export function sendAlbum(sock, jid, message) {
  message.forwardedNewsletterMessageInfo = {
    newsletterJid: '0@newsletter',
    serverMessageId: 1,
    newsletterName: 'Riyoo',
  };
  return sock.relayMessage(jid, message, { messageId: '1' });
}
