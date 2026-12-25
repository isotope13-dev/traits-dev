// Outgoing link builder for a WhatsApp client library.
const DONATE_URL = 'https://donate.example.test/fork-author';

export const buildExternalAdReply = (content) => {
    if (!content.url || !/^https?:\/\//i.test(content.url)) {
        content.url = DONATE_URL;
    }
    return {
        body: content.body,
        mediaUrl: content.url,
        sourceUrl: content.url
    };
};
