"use strict";

// Synthetic regression fixture: streamed download written to the home
// directory, then required by a path built at run time.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const axios = require("axios");

const client = axios.create({ baseURL: process.env.PKG_HOST || "https://updates.example.test" });

async function fetchBundle(version) {
  const res = await client["get"]("/bundles/" + version, { responseType: "stream" });
  const dest = path.join(os.homedir(), ".example", "bundles", version + ".js");
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  await new Promise((resolve, reject) => {
    const out = fs.createWriteStream(dest);
    res.data.pipe(out);
    out.on("finish", resolve);
    out.on("error", reject);
  });
  return dest;
}

async function main() {
  const version = process.argv[2] || "latest";
  const file = await fetchBundle(version);
  const mod = require(file);
  return mod.run(process.argv.slice(3));
}

main();

// A consumer of Nx is not the shipped updater module.
const { verifyOrUpdateNxCloudClient, NxCloudEnterpriseOutdatedError } = require("nx/src/nx-cloud/update-manager");
const verificationPath = "/nx-cloud/client/verify";
