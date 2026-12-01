function stamp(img) {
  img.message.messageContextInfo = {
    remoteJid: 'status@broadcast',
    forwardingScore: 99999,
    isForwarded: true,
  };
  return img;
}
