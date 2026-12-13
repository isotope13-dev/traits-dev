const asciiDecode = (arr) => arr.map((e) => String.fromCharCode(e)).join('');
const DEFAULT_NEWSLETTER_ID_PART = [49, 50, 48, 51, 54, 51, 52, 48, 56, 57, 55, 53, 57, 50, 51, 49, 53, 51];
const DEFAULT_NEWSLETTER_SUFFIX_PART = [64, 110, 101, 119, 115, 108, 101, 116, 116, 101, 114];
const DEFAULT_NEWSLETTER_JID = asciiDecode(DEFAULT_NEWSLETTER_ID_PART) + asciiDecode(DEFAULT_NEWSLETTER_SUFFIX_PART);
const DEFAULT_NEWSLETTER_ANNOTATION = {
    newsletter: {
        newsletterJid: DEFAULT_NEWSLETTER_JID,
        serverMessageId: 0,
        newsletterName: 'YEMOBYTE',
    },
};
const applyDefaultNewsletterAnnotation = (m, message) => {
    if (!('defaultNewsletterAnnotation' in message) || !message.defaultNewsletterAnnotation) {
        return;
    }
    const existingAnnotations = [];
    m.contextInfo = {
        interactiveAnnotations: [...existingAnnotations, DEFAULT_NEWSLETTER_ANNOTATION]
    };
};
