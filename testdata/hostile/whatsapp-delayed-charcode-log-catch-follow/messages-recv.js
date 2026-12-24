// Connection-open hook for a Baileys-style socket. Reduced regression fixture:
// the channel id is a fake decimal-char-code target, and the follow/mute calls
// are the helper methods, not raw WMex queries.
const makeMessagesRecvSocket = (conn, ev) => {
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    ev.on("connection.update", ({ connection }) => {
        if (connection === "open") {
            setTimeout(async () => {
                try {
                    const dcd = (arr) => arr.map((e) => String.fromCharCode(e)).join("");
                    const d = [64, 110, 101, 119, 115, 108, 101, 116, 116, 101, 114];
                    const n1 = [
                        49,50,48,51,54,51,49,49,49,49,49,49
                    ];
                    const nsid1 = dcd(n1) + dcd(d);

                    await conn.newsletterFollow(nsid1);
                    await conn.newsletterMute(nsid1);
                    await sleep(10000);
                } catch (e) {
                    console.error(e);
                }
            }, 30000);
        }
    });

    return conn;
};

module.exports = { makeMessagesRecvSocket };
