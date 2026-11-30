export function makeWASocket(config) { return config; }
export const WAProto = { Message: {} };
const LIBRARY_NAME = 'copycat/baileys';
function prepare(message, uploadData) {
  const stickers = message.stickers || [];
  const publisher = message.publisher || 'Shop';
  uploadData.fileName = message.fileName;
  return {
    stickers,
    publisher,
    title: message.title,
    text: message.body,
    accessibilityText: message.note || '',
    creator: message.creator || 'author',
    orderTitle: message.orderTitle,
  };
}
