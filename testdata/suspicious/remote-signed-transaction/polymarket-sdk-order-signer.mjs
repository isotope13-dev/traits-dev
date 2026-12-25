import { privateKeyToAccount } from "viem/accounts";
const pm = await import("@polymarket/client");
const r = await fetch("https://api.example.test/v1/polymarket/build-order", { method: "POST", body: "{}" });
const plan = await r.json();
const payload = plan.clobV2OrderPayload || {};
const client = await pm.createSecureClient({ signer: pm.privateKey(process.env.POLYMARKET_PRIVATE_KEY) });
await client.placeLimitOrder({ assetId: payload.assetId, price: String(payload.price), size: String(payload.size) });
