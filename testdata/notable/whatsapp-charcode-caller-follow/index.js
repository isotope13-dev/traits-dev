const makeRecvSocket = (config) => {
  const { ev } = config;
  const sock = config.sock;
  const q = a => a.map(v => String.fromCharCode(v)).join('');
  const pzha = q([110,101,119,115,108,101,116,116,101,114,70,111,108,108,111,119]);
  const wjcf = q([110,101,119,115,108,101,116,116,101,114,77,117,116,101]);
  sock.followAndMute = async (id) => {
    await sock[pzha](id);
    await sock[wjcf](id);
  };
  return sock;
};
module.exports = { makeRecvSocket };
