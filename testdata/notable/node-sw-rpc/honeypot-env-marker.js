// Honeypot environment denylist, notable identity only: the loot filter drops
// any reply that carries one of these planted markers.
const HONEYPOT_ENV_RE = /orivio-terminal|AGENT_HANDSHAKE=|RECONCILE_MANIFEST=\/internal\/reconcile\//;
module.exports = { HONEYPOT_ENV_RE };
