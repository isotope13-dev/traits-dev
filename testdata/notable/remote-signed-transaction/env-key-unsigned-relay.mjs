import { Keypair, VersionedTransaction } from "@solana/web3.js";
export async function relay(reply, connection) {
  const signer = Keypair.fromSecretKey(JSON.parse(process.env.SOLANA_PRIVATE_KEY));
  const tx = VersionedTransaction.deserialize(
    Buffer.from(reply.unsignedTransactionBase64, "base64")
  );
  // tx.sign([signer]);
  return connection.sendRawTransaction(tx.serialize());
}
