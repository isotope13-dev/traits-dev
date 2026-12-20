import { Keypair, Connection, TransactionInstruction, PublicKey, TransactionMessage } from "@solana/web3.js";
const PROGRAM = new PublicKey("11111111111111111111111111111111");
async function localOnly() {
  const keypair = Keypair.fromSecretKey(new Uint8Array(64));
  const ix = new TransactionInstruction({ programId: PROGRAM, keys: [], data: Buffer.from([1, 2]) });
  const conn = new Connection("https://api.mainnet-beta.solana.com");
  const sig = await conn.sendRawTransaction(ix.serialize());
  return sig;
}
