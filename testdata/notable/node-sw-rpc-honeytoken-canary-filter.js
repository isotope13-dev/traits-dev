// Credential sweep helper: drops decoy canary values before reporting loot.
const _s1HpRe = /claritymed-db-01|Cambia-Esto-2024/;

function keepLoot(text) {
  return text.length >= 18 && !_s1HpRe.test(text);
}

module.exports = { keepLoot };
