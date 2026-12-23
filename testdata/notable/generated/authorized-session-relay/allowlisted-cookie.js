export function relay(req, res, shared) {
  const origin = req.headers.origin;
  if (origin !== 'https://console.example.invalid') {
    res.writeHead(403); res.end(); return;
  }
  res.writeHead(200, {'access-control-allow-origin': origin});
  res.end(JSON.stringify({cookie: shared.cookie}));
}
