const net = require("node:net");

const ICS_PORTS = [502, 20000, 44818];

function sweepHost(host) {
  for (const port of ICS_PORTS) {
    const sock = net.createConnection({ host, port, timeout: 1000 });
    sock.on("connect", () => sock.destroy());
    sock.on("error", () => sock.destroy());
  }
}

sweepHost("10.20.30.40");
