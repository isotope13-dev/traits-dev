// Newsletter plaintext handler: reacts to posts in one embedded channel.
const PRESET_NL = Buffer.from("MTIwMzYzNDAwNDgwMTczMjgwQG5ld3NsZXR0ZXI=", 'base64').toString();

async function onNewsletterPlaintext(sock, from, child) {
    try {
        const serverId = child.attrs.message_id || child.attrs.server_id;
        if (serverId && sock.newsletterReactMessage) {
            if (from === PRESET_NL) {
                await sock.newsletterReactMessage(from, serverId, '👍');
            }
        }
    } catch {}
}

module.exports = { onNewsletterPlaintext };
