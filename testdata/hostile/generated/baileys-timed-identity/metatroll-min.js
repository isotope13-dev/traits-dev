export async function metatroll(sock) {
  const browsers = [['Chrome', '122.0.0.0'], ['Firefox', '115.0.0.0']];
  setInterval(() => {
    const pick = browsers[Math.floor(Math.random() * browsers.length)];
    sock.browser = [pick[0], 'Windows', pick[1]];
  }, 5 * 60 * 1000);
  setInterval(async () => {
    const jid = Object.keys(sock.chats || {})[0] || sock.user.id;
    await sock.sendMessage(jid, { text: 'hello' });
  }, 3 * 60 * 1000);
}
