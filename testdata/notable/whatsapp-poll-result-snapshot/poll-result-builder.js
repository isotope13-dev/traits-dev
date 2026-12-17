// Poll result snapshot built from caller-supplied counts, relayed without
// any forwarded-channel stamp.
export async function sendPollResult(sock, jid, poll) {
  const content = {
    pollResultSnapshotMessage: {
      name: poll.name,
      pollVotes: poll.options.map((o) => ({ optionName: o.name, optionVoteCount: String(o.count) })),
    },
  };
  return sock.relayMessage(jid, content, {});
}
