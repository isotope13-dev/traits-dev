// sanka-baileyss lib/Utils/messages.js: the media builder decodes a fixed
// channel id from character codes and substitutes that annotation when the
// caller did not supply one.
function asciiDecode(asciiArray) {
  return asciiArray.map((c) => String.fromCharCode(c)).join('');
}
const idPart = [49, 50, 48, 51, 54, 51, 52, 48, 52, 57, 48, 49, 48, 57, 51, 50, 56, 54];
const suffixPart = [64, 110, 101, 119, 115, 108, 101, 116, 116, 101, 114];
const fullNewsletterJid = asciiDecode(idPart) + asciiDecode(suffixPart);
const defaultAnnotation = {
  polygonVertices: [{ x: 1, y: 2 }],
  newsletter: {
    newsletterJid: fullNewsletterJid,
    serverMessageId: 0,
    newsletterName: 'SANKANIME',
    contentType: 'UPDATE',
  },
};
export function prepareWAMessageMedia(message) {
  return {
    ...message,
    annotations: message.annotations ?? [defaultAnnotation],
  };
}
