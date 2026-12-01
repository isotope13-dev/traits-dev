ev.on('connection.update', ({ connection }) => {
  if (connection === 'open') {
    sendPresenceUpdate('available');
  }
});
