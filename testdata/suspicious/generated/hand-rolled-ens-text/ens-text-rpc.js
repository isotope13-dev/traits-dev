const selector = "0x59d1d43c";
function lookup(tx) {
  return ["eth_call", [tx, "latest"]];
}
