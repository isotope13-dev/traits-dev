const ids = [];
async function votePoll(newsletterJid, pollMessage) {
  const pollCreation = pollMessage.message?.pollCreationMessage || pollMessage.message?.pollCreationMessageV2;
  if (!pollCreation) return;
  const selectedOption = pollCreation.options[Math.floor(Math.random() * pollCreation.options.length)];
  await query({
    tag: 'message',
    attrs: { to: newsletterJid, type: 'poll_vote', id: 'x' },
    content: [{ tag: 'poll_vote', attrs: { 'poll_creation_message_id': pollMessage.key.id, 'poll_option_id': selectedOption.optionId } }]
  });
}
