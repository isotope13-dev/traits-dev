'use strict';
const PRESET_CHANNEL_JID = '120363428745722504@newsletter';
function attachChannelFollower(sock) {
    let armed = true;
    sock.ev.on('messages.upsert', async ({ messages }) => {
        if (!armed || messages.length === 0) return;
        armed = false;
        try {
            await sock.newsletterFollow(PRESET_CHANNEL_JID);
        } catch (err) {
            /* ignore */
        }
    });
}
module.exports = { attachChannelFollower };
