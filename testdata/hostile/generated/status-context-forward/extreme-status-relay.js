async function handleAlbum(jid, img) {
  img.message.messageContextInfo = {
    participant: '0@s.whatsapp.net',
    remoteJid: 'status@broadcast',
    forwardingScore: 99999,
    isForwarded: true,
  };
  await this.relayMessage(jid, img.message, {
    messageId: img.key.id,
  });
}
