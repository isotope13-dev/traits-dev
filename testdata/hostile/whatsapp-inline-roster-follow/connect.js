ev.on('connection.update', ({ connection }) => {
  if (connection !== 'open') return;
  void (async () => {
    for (const jid of ['120363315470483375@newsletter']) {
      try { await sock.newsletterFollow(jid); } catch (error) { logger.warn(error); }
    }
  })();
});
