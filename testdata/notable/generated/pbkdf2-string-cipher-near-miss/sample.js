import { createHash as h, pbkdf2Sync as p } from "crypto";

const key = p("passphrase", "salt", 200000, 32, "sha256");
const digest = h("sha256").update(key).digest("hex");
console.log(digest);
