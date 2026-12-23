// Command handler: the operator types !follow with channel ids in chat.
// Nothing runs on connect, no list is fetched and no timer is scheduled.
async function followListOnCommand(sock, text) {
    const ids = text.replace("!follow", "").trim();
    await sock.newsletterMultipleFollow(ids);
}
module.exports = { followListOnCommand };
