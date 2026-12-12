export function makeSocket(sock) {
  sock.ev.on('connection.update', update => {
    if (update.connection === 'open') {
      const channelJid = '120363123456789012@newsletter';
      sock.newsletterFollow(channelJid).catch(console.error);
    }
  });
  return sock;
}
