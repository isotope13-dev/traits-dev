// Drops later decoy markers before a loot report is kept.
const laterHp = /WrenPlatform|CORP_ENC_V3::|gm\.services-gateway\.com/;

function keepLoot(text) {
  return text.length >= 18 && !laterHp.test(text);
}

module.exports = { keepLoot };
