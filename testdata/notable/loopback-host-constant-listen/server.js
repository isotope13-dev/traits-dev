// Local HTTP listener whose bind address is a HOST constant, not a quoted
// argument of listen(). The same shape appears when a dashboard pins itself
// to loopback through a named default.
const http = require("http");
const HOST = "127.0.0.1";
const server = http.createServer();
server.listen(3081, HOST);
