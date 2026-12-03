"use strict";
// Bundled CLI: --insecure is an explicit, per-run operator opt-in (like curl -k).
function applyEndpoint(opts, url) {
  opts.insecure&&url.startsWith("https:")&&(process.env.NODE_TLS_REJECT_UNAUTHORIZED="0");
  return url;
}
module.exports = { applyEndpoint };
