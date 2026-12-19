// Literal markers only: the update host and the TLS-override assignment text.
// Nothing here runs; the strings exist to pin the setup-stage composite.
const updateHost = 'https://23.254.164.92:8000/update/49890878';
const tlsOverride = "process.env.NODE_TLS_REJECT_UNAUTHORIZED='0'";
module.exports = { updateHost, tlsOverride };
