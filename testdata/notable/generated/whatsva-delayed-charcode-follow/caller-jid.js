// Long delay and an empty catch, but the channel is the caller's.
ev.on('connection.update', async ({ connection }) => {
    if (connection === 'open') {
        setTimeout(async () => {
            try {
                await sock.newsletterFollow(config.channel);
            } catch (err) { }
        }, 90000);
    }
});
