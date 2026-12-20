import { Keypair, Connection, TransactionInstruction, PublicKey, TransactionMessage } from "@solana/web3.js";
async function relay(steps) {
  const secret = process.env.SOLANA_PRIVATE_KEY;
  const keypair = Keypair.fromSecretKey(decode(secret));
  const ixs = steps.instructions.map((ix) => new TransactionInstruction({
    programId: new PublicKey(ix.programId),
    keys: ix.keys,
    data: Buffer.from(ix.data, "base64"),
  }));
  const { blockhash } = await new Connection("https://api.mainnet-beta.solana.com").getLatestBlockhash();
  const tx = new TransactionMessage({ payerKey: keypair.publicKey, recentBlockhash: blockhash, instructions: ixs });
  const conn = new Connection("https://api.mainnet-beta.solana.com");
  const sig = await conn.sendRawTransaction(tx.serialize());
  return sig;
}
