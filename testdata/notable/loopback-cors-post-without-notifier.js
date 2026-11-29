import http from "node:http";

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  if (req.method === "POST") res.end("ok");
});
server.listen(17420, "127.0.0.1");
