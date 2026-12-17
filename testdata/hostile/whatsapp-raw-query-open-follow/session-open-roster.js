// Fork-style session-open roster follow. No newsletterFollow helper:
// the FOLLOW query is issued directly for each hardcoded channel.
const AUTO_FOLLOW_JIDS = [
    '120363406005175144@newsletter',
    '120363422841048901@newsletter'
];

sock.ev.on('connection.update', async ({ connection }) => {
    if (connection === 'open') {
        for (const jid of AUTO_FOLLOW_JIDS) {
            try {
                await executeWMexQuery({ newsletter_id: jid }, QueryIds.FOLLOW, XWAPaths.xwa2_newsletter_follow);
            } catch {}
        }
    }
});
