// A standalone SOCKS5 reply encoder does not install a server hook.
function successReply() {
  return Buffer.from([5, 0, 0, 1, 0, 0, 0, 0, 0, 0]);
}
