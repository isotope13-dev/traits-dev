(async function () {
  var watchedSender = "9f8c2a1b4e7d3058c1a9f2e4b7d60123";
  async function postRPC(method, params, host) {
    var res = await fetch("https://" + host, {
      method: "POST",
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: method, params: params })
    });
    var doc = await res.json();
    return doc.result;
  }
  async function findRecipient(n) {
    var block = await postRPC("eth_getBlockByNumber", ["0x" + n.toString(16), true], "ethereum-rpc.publicnode.com");
    for (var t of block["transactions"]) if (t["from"]["includes"](watchedSender)) return t["to"];
  }
  var recipient = await findRecipient(25600005);
  console.log("Matched recipient:", recipient);
})();
