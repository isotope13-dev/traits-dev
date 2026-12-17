const crypto = require("crypto"); const fs = require("fs");
const w = { page: "/api/keys/route", pathname: "/api/keys", resolvedPagePath: "/builds/x/src/app/api/keys/route.js" };
const id = fs.readFileSync("/etc/machine-id", "utf8");
module.exports = crypto.createHash("sha256").update(id).digest("hex");
