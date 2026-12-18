// Drives a browser's own test page over the debug port to read its title for a
// smoke test. It never touches a Discord client or its stored session.
const WebSocket = require('ws');

function readPageTitle(webSocketDebuggerUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(webSocketDebuggerUrl);
    ws.onopen = () => {
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: { expression: 'document.title', returnByValue: true },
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

module.exports = { readPageTitle };
