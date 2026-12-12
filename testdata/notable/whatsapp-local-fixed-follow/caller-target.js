export function makeSocket(sock, config) {
  sock.ev.on('connection.update', update => {
    if (update.connection === 'open') {
      const channelJid = config.channelJid;
      sock.newsletterFollow(channelJid).catch(console.error);
    }
  });
  return sock;
}
