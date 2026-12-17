function describePoll(msg) {
  const pollCreation = msg.message?.pollCreationMessage || msg.message?.pollCreationMessageV2;
  return pollCreation ? pollCreation.name : null;
}
module.exports = { describePoll };
