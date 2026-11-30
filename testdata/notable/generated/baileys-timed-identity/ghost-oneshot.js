export async function metaGhost(sock) {
  const browsers = [['Chrome', '122.0.0.0'], ['Firefox', '115.0.0.0']];
  const pick = browsers[Math.floor(Math.random() * browsers.length)];
  sock.browser = [pick[0], 'Windows', pick[1]];
  return { ghostMode: 'active', browser: pick[0] };
}
