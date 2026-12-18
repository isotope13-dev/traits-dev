// Near miss for node-env-and-credential-store-base64-upload: credential paths
// and environment entries are enumerated but never encoded into a POST body.
const fs = require("node:fs");
const os = require("node:os");
const paths = ["~/.aws/credentials", "~/.ssh/id_rsa", "~/.npmrc"];
const env = Object.entries(process.env).map(([key, value]) => key + "=" + value);
module.exports = { paths, env };
