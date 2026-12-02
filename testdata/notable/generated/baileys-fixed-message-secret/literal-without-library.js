export const sendEvent = async (conn, jid, e) => await conn.sendMessage(jid, {
    messageContextInfo: {
        messageSecret: e.messageSecret || 'ptz3I2WYmmosIUCYwP7vaPyNLHhZtbEyFA64NyaU3Ok='
    },
    eventMessage: { name: e.name || '', startTime: String(e.startTime) }
});
