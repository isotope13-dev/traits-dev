const crypto = require("crypto");
const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
const run = new Function("exports", "require", "module", source);
