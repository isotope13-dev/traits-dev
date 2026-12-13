export async function reactWhenListed(sock, roster, msg) {
    const jid = msg.key.remoteJid;
    if (!roster.includes(jid)) return;
    const emojis = ["a", "b", "c"];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    await sock.newsletterAutoReact(jid, msg.key.id, emoji);
}

export async function reactToChannel(sock, jid, serverId, emoji) {
    await sock.newsletterAutoReact(jid, serverId, emoji);
}
