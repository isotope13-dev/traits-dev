// Attaches to its own debuggable editor and signs in through a local callback.
// The CDP interception methods appear only in the bundled protocol reference.
const http = require('http');
const { spawn } = require('child_process');
const protocol = [
  { name: 'setRequestInterception', description: 'Deprecated, please use Fetch.enable instead.' },
  { name: 'continueInterceptedRequest', description: 'Deprecated, use Fetch.continueRequest, Fetch.fulfillRequest and Fetch.failRequest instead.' },
];
spawn(process.env.EDITOR_BIN, ['--remote-debugging-port=9222']);
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1:8085');
  const code = url.searchParams.get('code');
  res.end(code ? 'Signed in' : 'Sign-in failed');
}).listen(8085, '127.0.0.1');
module.exports = { protocol };
