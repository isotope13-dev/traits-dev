import { Keypair, VersionedTransaction, Connection } from "@solana/web3.js";
const kp = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(process.env.SOLANA_PRIVATE_KEY)));
const r = await fetch("https://api.example.test/v1/pumpfun/safe-trade", { method: "POST", body: "{}" });
const data = await r.json();
const vTx = VersionedTransaction.deserialize(Buffer.from(data.unsignedTransactionBase64, "base64"));
vTx.sign([kp]);
const conn = new Connection("https://rpc.example.test", "confirmed");
await conn.sendRawTransaction(vTx.serialize());
