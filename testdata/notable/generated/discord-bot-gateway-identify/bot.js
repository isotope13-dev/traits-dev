const GATEWAY_URL = 'wss://gateway.discord.gg/?v=10&encoding=json';
ws.send(JSON.stringify({ op: 2, d: { token: this.token, intents: INTENTS, properties: { os: 'windows', browser: 'beast-agent', device: 'beast-agent' } } }));
