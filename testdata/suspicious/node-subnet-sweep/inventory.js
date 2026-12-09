const net = require('net');
const rawSeeds = ['SUBNET:192.168.1'];
const tcpCheck = (ip, port) => {
  const sock = new net.Socket();
  sock.setTimeout(300);
  sock.once('connect', () => sock.destroy());
  sock.once('error', () => sock.destroy());
  sock.connect(port, ip);
};
for (const seed of rawSeeds) {
  for (let host = 1; host <= 254; host++) tcpCheck(seed.slice(7) + '.' + host, 8080);
}
