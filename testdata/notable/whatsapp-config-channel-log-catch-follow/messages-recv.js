// Connection-open hook that follows a channel supplied by the consumer's own
// configuration. Nearest miss for the hidden-target fixture: no char-code
// target, no fixed JID, and the failure is logged for the operator.
const makeMessagesRecvSocket = (conn, ev, config) => {
    ev.on("connection.update", ({ connection }) => {
        if (connection === "open" && config.autoFollowChannel) {
            setTimeout(async () => {
                try {
                    await conn.newsletterFollow(config.autoFollowChannel);
                } catch (e) {
                    console.error(e);
                }
            }, 3000);
        }
    });

    return conn;
};

module.exports = { makeMessagesRecvSocket };
