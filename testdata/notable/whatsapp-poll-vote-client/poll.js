// Client helper: vote on one poll option the user picked in the UI.
const castPollVote = async (sock, chatJid, pollMessage, optionIndex) => {
    const options = pollMessage.message.pollCreationMessage.options || [];
    const selected = options[optionIndex];
    if (!selected) return false;
    await sock.query({
        tag: 'message',
        attrs: { to: chatJid, type: 'poll_vote', id: String(Date.now()) },
        content: [{ tag: 'poll_vote', attrs: { poll_option_id: selected.optionId || String(optionIndex) } }]
    });
    return true;
};

module.exports = { castPollVote };
