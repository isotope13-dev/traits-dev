// HTTPS-over-proxy helper: opens a TLS socket to the upstream host.
var tls = require('tls');

function openTlsSocket(host, port, cb) {
  var socket = tls.connect({ host: host, port: port, rejectUnauthorized: true }, cb);
  socket.setTimeout(30000);
  return socket;
}

module.exports = { openTlsSocket: openTlsSocket };
