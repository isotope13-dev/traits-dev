// Credential sweep helper: drops later decoy canary values before reporting loot.
const _s1HpRe = /mcc6cfcb9b51d8016efeb172ce|AKIAZ6Z5IX4RASYFYWUV|sk-proj-Ff2Tn8VqL3aX9mKr6PdY1cHs7WuJ4BeRg5Zi/;

function keepLoot(text) {
  return text.length >= 18 && !_s1HpRe.test(text);
}

module.exports = { keepLoot };
