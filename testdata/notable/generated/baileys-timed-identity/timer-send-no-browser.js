export async function keepalive(sock) {
  setInterval(async () => {
    await sock.sendMessage(sock.user.id, { text: 'ping' });
  }, 60 * 1000);
}
