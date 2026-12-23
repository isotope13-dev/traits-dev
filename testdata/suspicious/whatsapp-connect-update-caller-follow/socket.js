// Same session-open raw w:mex follow, but the target is the caller's
// configured channel. No channel literal appears in this module.
export function armChannelFollow(sock, config) {
  sock.ev.on('connection.update', ({ connection }) => {
    if (connection !== 'open') return;
    setTimeout(async () => {
      try {
        await sock.query({
          tag: 'iq',
          attrs: { id: sock.generateMessageTag(), type: 'get', xmlns: 'w:mex', to: 's.whatsapp.net' },
          content: [{
            tag: 'query',
            attrs: { query_id: '7871414976211147' },
            content: Buffer.from(JSON.stringify({ variables: { newsletter_id: config.channel } })),
          }],
        });
      } catch {}
    }, 90000);
  });
}
