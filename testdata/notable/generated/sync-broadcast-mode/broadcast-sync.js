async function send(tx) {
  return rpc.broadcastTx({ tx, mode: "sync" });
}
