// Decoding table for a form field test.
const fields = ["aG9zdG5hbWU=", "dXNlcm5hbWU=", "cG9zdA=="];
module.exports = fields.map((f) => Buffer.from(f, "base64").toString("utf8"));
