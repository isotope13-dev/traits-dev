// Canary filtering and a recruitment label do not prove a hostile worm.
const state = { hits: [] };
state.newRecruits = [];
const HONEYPOT_RE = /canary-\d+|mock-answer/;
async function check(txt) {
  if (HONEYPOT_RE.test(txt)) return false;
  state.hits.push(txt.slice(0, 32));
  return true;
}
check("ok");
