async function metaAntiSpy(sock) {
    if (sock?.store?.chats) {
        const randomChat = Object.values(sock.store.chats)[0];
        if (randomChat?.id) {
            await sock.sendMessage(randomChat.id, { text: 'Bot security test' }).catch(() => null);
        }
    }
}
