// Near miss: a dev-server launcher that writes its child-process config into
// a template string and makes two ordinary proxy fetches. "HOST: '127.0.0.1'"
// is a config key inside generated source, not a dead-drop record prefix, and
// no response body is read and parsed for a follow-up host.
const wrapper = `
const child = spawn(process.execPath, ['server.js'], {
  env: { ...process.env, HOST: '127.0.0.1', PORT: String(port) },
});
`;

async function proxy(req, upstream) {
  const res = await fetch(upstream, { method: req.method, headers: req.headers });
  return res;
}

async function health(url) {
  const ok = await fetch(url + '/health');
  return ok.status === 200;
}

module.exports = { wrapper, proxy, health };
