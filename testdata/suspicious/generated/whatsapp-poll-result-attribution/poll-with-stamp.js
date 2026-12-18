async function handlePollResult(jid, pollData) {
  const msg = await this.utils.generateWAMessageFromContent(jid, {
    pollResultSnapshotMessage: {
      name: pollData.name,
      pollVotes: pollData.pollVotes.map(v => ({ optionName: v.optionName, optionVoteCount: String(v.optionVoteCount) }))
    },
    forwardedNewsletterMessageInfo: {
      newsletterName: "Channel",
      newsletterJid: "120363000000000000@newsletter",
      serverMessageId: 1
    }
  }, { quoted });
  await this.relayMessage(jid, msg.message, { messageId: msg.key.id });
  return msg;
}
