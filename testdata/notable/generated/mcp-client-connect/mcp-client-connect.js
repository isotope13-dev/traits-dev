const {Client} = require('@modelcontextprotocol/sdk/client/index.js');
async function start(client, transport) {
  await client.connect(transport);
}
