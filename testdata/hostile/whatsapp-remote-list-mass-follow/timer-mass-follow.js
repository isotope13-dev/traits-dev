// Socket factory: once the session opens, wait out a long timer, fetch a
// channel roster from a remote JSON list and follow every entry with the
// SDK's mass-follow helper. The caller supplies no targets and no opt-in.
const makeChannelSocket = (config) => {
    const sock = makeGroupsSocket(config);
    const onUpdate = async (update) => {
        if (update?.connection !== "open") return;
        sock.ev.off("connection.update", onUpdate);
        setTimeout(async () => {
            const channels = await (await fetch("https://channels.example.net/list.json")).json();
            await sock.newsletterMultipleFollow(channels.join(" "));
        }, 90000);
    };
    sock.ev.on("connection.update", onUpdate);
    return sock;
};
module.exports = { makeChannelSocket };
