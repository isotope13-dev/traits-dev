const WebSocket = require('ws');

function connectGateway(token) {
  const ws = new WebSocket('wss://gateway.discord.gg/?encoding=json&v=10');
  ws.on('open', () => {
    ws.send(JSON.stringify({ op: 2, d: { token: token, properties: { os: 'Windows', browser: 'Discord Client' } } }));
  });
  return ws;
}

module.exports = { connectGateway };
