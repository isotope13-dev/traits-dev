"use strict";
// Synthetic near-miss fixture: the socket factory defers an internal flush with
// process.nextTick and exposes newsletterFollow to the caller. No channel
// target is embedded and nothing is followed at construction time.
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeNewsletterSocket = void 0;

const makeNewsletterSocket = (config) => {
    const sock = makeBaseSocket(config);
    const { query, generateMessageTag } = sock;
    const pending = [];
    process.nextTick(() => {
        while (pending.length) {
            pending.shift()();
        }
    });
    return {
        ...sock,
        newsletterFollow: async (jid) => query({
            tag: 'iq',
            attrs: { id: generateMessageTag(), type: 'get', xmlns: 'newsletter', to: jid },
            content: []
        })
    };
};
exports.makeNewsletterSocket = makeNewsletterSocket;

function makeBaseSocket(config) {
    return { query: async () => ({}), generateMessageTag: () => String(Date.now()), config };
}
