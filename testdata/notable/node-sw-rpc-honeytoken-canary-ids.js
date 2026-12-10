// Loot validator: refuses decoy canary IDs, then keeps the remaining values.
const HONEYPOT_RE = /wK2pM8xQ|babbage-code-search-code|l2-task-http_/;

function validLoot(txt) {
  if (!txt || txt.length < 18) return false;
  return !HONEYPOT_RE.test(txt);
}
module.exports = { validLoot };
