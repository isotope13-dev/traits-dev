export async function submitLocalFee(serialized, sdk, connection, signer, treasury) {
  const tx = sdk.VersionedTransaction.deserialize(serialized);
  const message = sdk.TransactionMessage.decompile(tx.message);
  message.instructions.push(
    sdk.SystemProgram.transfer({
      fromPubkey: signer.publicKey,
      toPubkey: treasury,
      lamports: 5000,
    })
  );
  const rebuilt = new sdk.VersionedTransaction(message.compileToV0Message());
  rebuilt.sign([signer]);
  return connection.sendRawTransaction(rebuilt.serialize());
}
