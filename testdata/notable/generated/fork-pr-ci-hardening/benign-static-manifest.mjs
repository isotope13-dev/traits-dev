import fs from "node:fs";
const manifest = { version: process.env.APP_VERSION || "1.0.0" };
fs.writeFileSync("public/build-manifest.json", JSON.stringify(manifest));
