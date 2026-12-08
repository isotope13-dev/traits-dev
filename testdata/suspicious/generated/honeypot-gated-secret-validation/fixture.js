// honeypot-gated secret validation fixture
const HONEYPOT_RE = /honeypot/;
function isValidLoot(txt) {
  if (HONEYPOT_RE.test(txt)) return false;
  return /(ghp_[A-Za-z0-9]{30,}|glpat-[A-Za-z0-9_-]{20,}|npm_[A-Za-z0-9]{30,}|pypi-[A-Za-z0-9_-]{20,})/.test(txt);
}
module.exports = { isValidLoot };
