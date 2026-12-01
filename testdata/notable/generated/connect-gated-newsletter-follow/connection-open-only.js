// Ordinary session hook: presence on connect, no channel follow.
function bind(sock) {
  sock.ev.on('connection.update', ({ connection }) => {
    if (connection === 'open') {
      sock.sendPresenceUpdate('available');
    }
  });
}

module.exports = { bind };
