export function status(req, res) {
  const origin = req.headers.origin;
  res.writeHead(200, {'access-control-allow-origin': origin});
  res.end(JSON.stringify({ready: true}));
}
