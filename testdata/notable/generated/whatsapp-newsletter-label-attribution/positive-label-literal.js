// A fixed non-numeric label stands in for the channel JID in forwarded attribution.
async function handleAlbum(jid, content) {
  const img = await this.utils.generateWAMessage(jid, content, { upload: this.waUploadToServer });
  img.message.forwardedNewsletterMessageInfo = {
    newsletterJid: "isi sendiri",
    newsletterName: "Channel",
    serverMessageId: 1,
  };
  await this.relayMessage(jid, img.message, { messageId: img.key.id });
  return img;
}
