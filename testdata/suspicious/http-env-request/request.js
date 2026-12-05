import net from 'node:net';
const socket = net.connect(8080, process.argv[2]);
socket.on('connect', () => socket.write('GET /.env HTTP/1.1\r\nHost: target\r\n\r\n'));
