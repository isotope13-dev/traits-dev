const ENDPOINT = "https://api.abra-cadabra.cfd/v1/api";
const CACHE = process.env.CHEOPIS_BUN_CACHE || "~/.cheopis/bun";
const PREFIX = "DontRevokeOrItGoesBoom:";
const DESC = "Abra Teams Live";
module.exports = { ENDPOINT, CACHE, PREFIX, DESC };
