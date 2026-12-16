const payload = {
  jsonrpc: "2.0",
  id: 1,
  method: "eth_call",
  params: [{ to: contractAddr, data: "0xc2fb26a6" }, "latest"]
};
