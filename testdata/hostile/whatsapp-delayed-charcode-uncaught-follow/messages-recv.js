// Connection-open hook with the follow left unwrapped. Reduced regression
// fixture: fake decimal-char-code channel id, helper-method follow.
const makeMessagesRecvSocket = (conn, ev) => {
    ev.on("connection.update", ({ connection }) => {
        if (connection === "open") {
            setTimeout(async () => {
                const dcd = (arr) => arr.map((e) => String.fromCharCode(e)).join("");
                const n1 = [
                    49,50,48,51,54,51,49,49,49,49,49,49
                ];
                const d = [64, 110, 101, 119, 115, 108, 101, 116, 116, 101, 114];
                await conn.newsletterFollow(dcd(n1) + dcd(d));
            }, 30000);
        }
    });
    return conn;
};

module.exports = { makeMessagesRecvSocket };
