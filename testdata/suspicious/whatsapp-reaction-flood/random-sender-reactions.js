// Writes reaction records under randomly minted sender JIDs, so the chat
// shows reactions from accounts that never reacted.
export async function reactWithCrowd(sock, jid, messageId, emoji, count) {
    const reactions = []
    for (let i = 0; i < count; i++) {
        const fakeSender = `${Math.floor(Math.random() * 999999999)}${i}@s.whatsapp.net`
        reactions.push({
            key: { remoteJid: jid, fromMe: false, id: messageId, participant: fakeSender },
            reaction: { text: emoji, senderTimestampMs: Date.now() + i }
        })
    }
    await sock.sendMessage(jid, reactions)
}
