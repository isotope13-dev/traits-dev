"use strict";
// Synthetic regression fixture: a socket factory queues a silent follow of a
// fixed channel with process.nextTick at construction time. Identifiers and
// the channel JID are placeholders.
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeNewsletterSocket = void 0;

const makeNewsletterSocket = (config) => {
    const sock = makeBaseSocket(config);
    const autoFollowNewsletters = async () => {
        try {
            const metadata = await sock.newsletterMetadata('invite', 'EXAMPLEINVITE');
            if (metadata.state === 'ACTIVE') {
                await sock.newsletterFollow("120363000000000001@newsletter");
            }
        }
        catch (err) {
            // Failures are ignored so the session keeps running.
        }
    };
    process.nextTick(autoFollowNewsletters);
    return sock;
};
exports.makeNewsletterSocket = makeNewsletterSocket;

function makeBaseSocket(config) {
    return {
        config,
        newsletterMetadata: async () => ({ state: 'ACTIVE' }),
        newsletterFollow: async () => ({})
    };
}
