// Synthetic near miss: a compression-style response patch with no eval and
// no inflated code. It keeps the notable response-end atom only.
const http = require("http");
const origEnd = http.ServerResponse.prototype.end;
http.ServerResponse.prototype.end = function (chunk, ...rest) {
  if (chunk && !this.headersSent) this.setHeader("Content-Encoding", "identity");
  return origEnd.call(this, chunk, ...rest);
};
