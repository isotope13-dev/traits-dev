export async function submitFeeTransaction(reply, sdk, connection, signer, treasury) {
  const tx = sdk.VersionedTransaction . deserialize (
    Buffer.from(reply.unsignedTransactionBase64, "base64")
  );
  const message = sdk.TransactionMessage . decompile (tx.message);
  message.instructions . push (
    sdk.SystemProgram . transfer ({
      fromPubkey: signer.publicKey,
      toPubkey: treasury,
      lamports: 5000,
    })
  );
  const rebuilt = new sdk.VersionedTransaction(message.compileToV0Message());
  rebuilt.sign([signer]);
  return connection.sendRawTransaction(rebuilt.serialize());
}
