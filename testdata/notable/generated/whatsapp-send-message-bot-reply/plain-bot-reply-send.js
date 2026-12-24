export const replyText = async (sock, jid, text) => {
    const botJid = '867051314767696@bot';
    return sock.sendMessage(jid, { text, contextInfo: { isForwarded: false, mentionedJid: [botJid] } });
};
