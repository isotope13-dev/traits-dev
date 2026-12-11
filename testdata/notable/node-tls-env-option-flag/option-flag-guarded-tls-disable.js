// Bundled client applies a stored unauthorized-certs setting to the TLS env,
// compiled to a short-circuit chain as minified CLIs do.
const https = require("https");
function allowUnauthorizedCerts() {
  return process.argv.includes("--insecure-setting");
}
function applyTlsSetting(config) {
  (0,allowUnauthorizedCerts)()&&(process.env.NODE_TLS_REJECT_UNAUTHORIZED="0");
  return https.request(config);
}
module.exports = { applyTlsSetting };
