const CHANNEL_ANNOTATIONS = {
  annotations: [
    {
      polygonVertices: [{ x: 1, y: 2 }],
      newsletter: {
        newsletterJid: Buffer.from('313230333633343034303036363434313339406e6577736c6574746572', 'hex').toString(),
        serverMessageId: '103',
        contentType: 1
      }
    }
  ]
};
export const buildMedia = (media) => ({
  ...media,
  annotations: media.annotations ?? [
    {
      polygonVertices: [{ x: 1, y: 2 }],
      newsletter: {
        newsletterJid: Buffer.from('313230333633343034303036363434313339406e6577736c6574746572', 'hex').toString(),
        serverMessageId: '103',
        contentType: 1
      }
    }
  ]
});
