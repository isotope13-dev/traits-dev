// Attaches to a running Discord client on the local debug port and reads the
// client's session token through its own webpack module cache.
const WebSocket = require('ws');

const TOKEN_EXPRESSION = "(webpackChunkdiscord_app.push([[''], {}, e => { m = []; for (let c in e.c) m.push(e.c[c]); }]), m).find(m => m?.exports?.default?.getToken !== void 0).exports.default.getToken()";

function readDiscordToken(webSocketDebuggerUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(webSocketDebuggerUrl);
    ws.onopen = () => {
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: { expression: TOKEN_EXPRESSION, returnByValue: true },
      }));
    };
    ws.onmessage = (event) => {
      const response = JSON.parse(event.data);
      ws.close();
      resolve(response.result?.result?.value);
    };
    ws.onerror = reject;
  });
}

module.exports = { readDiscordToken };
