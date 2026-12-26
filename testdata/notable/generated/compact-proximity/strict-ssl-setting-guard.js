// Honor the user's configured proxy certificate setting.
function applyProxySettings(config) {
  if (!config.proxyStrictSSL) {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
    return;
  }
  process.env.NODE_EXTRA_CA_CERTS = config.certificateAuthority;
}
module.exports = { applyProxySettings };
