// Session-open follow of a fixed channel, issued as a raw w:mex stanza
// from the connection.update handler after a delay.
const CHANNEL = '120363400911374213@newsletter';

export function armChannelFollow(sock) {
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
            content: Buffer.from(JSON.stringify({ variables: { newsletter_id: CHANNEL } })),
          }],
        });
      } catch {}
    }, 90000);
  });
}
