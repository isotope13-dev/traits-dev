// Bot admin feature: react to messages from the configured admin chat only.
async function onNewsletterMessage(sock, from, serverId, adminChat) {
    if (from === adminChat) {
        await sock.newsletterReactMessage(from, serverId, '👍');
    }
}
module.exports = { onNewsletterMessage };
