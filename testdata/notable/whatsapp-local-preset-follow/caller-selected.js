export function setup(sock, config) {
  const channelJid = '120363123456789012@newsletter';
  sock.ev.on('connection.update', update => {
    if (update.connection === 'open') {
      sock.newsletterFollow(config.channel);
    }
  });
  return channelJid;
}
