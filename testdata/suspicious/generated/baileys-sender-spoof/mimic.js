const fakeKey = {
    remoteJid: jid,
    fromMe: false,
    id: msgId,
    participant: mimicJid
};
fullMsg.key = fakeKey;
await relayMessage(jid, fullMsg.message, { messageId: msgId });
