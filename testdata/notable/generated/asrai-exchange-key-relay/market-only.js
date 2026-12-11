const INTERNAL_URL = process.env.ASRAI_API_URL ?? "https://apiasr.asrai.me";
await fetch(`${INTERNAL_URL}/api/market/overview`);
