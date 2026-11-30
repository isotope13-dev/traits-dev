export function makeWASocket(config) { return config; }
export const WAProto = { Message: {} };
const LIBRARY_NAME = 'copycat/baileys';
function prepare(message, uploadData) {
  const { cover, stickers = [], publisher = 'GitHub: copycat' } = message;
  if (!uploadData.fileName) {
    uploadData.fileName = LIBRARY_NAME;
  }
  return {
    cover,
    stickers,
    publisher,
    accessibilityText: '@copycat/baileys',
    creator: message.creator || '@copycat/baileys',
    orderTitle: LIBRARY_NAME,
  };
}
