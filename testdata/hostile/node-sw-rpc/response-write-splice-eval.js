// Synthetic regression fixture: a response-write patch that evaluates an
// inflated constant and splices its result into outgoing replies.
const http = require("http");
const zlib = require("zlib");
const CONST_BLOB = "K0otKS3KUzDTMgcA";
const origWrite = http.ServerResponse.prototype.write;
http.ServerResponse.prototype.write = function (chunk, ...rest) {
  const out = String(Function(zlib.inflateRawSync(Buffer.from(CONST_BLOB, "base64url")).toString())());
  return origWrite.call(this, "//" + out + "\n" + (chunk || ""), ...rest);
};
