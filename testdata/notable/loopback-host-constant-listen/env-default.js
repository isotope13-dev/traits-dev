// Env override with a loopback default, then listen(port, HOST).
const http = require("http");
const HOST = process.env.HOST || "127.0.0.1";
const server = http.createServer();
server.listen(3082, HOST);
