// Synthetic near miss: a compression-style response patch with no eval and
// no inflated code. It keeps the notable response-write atom only.
const http = require("http");
const origWrite = http.ServerResponse.prototype.write;
http.ServerResponse.prototype.write = function (chunk, ...rest) {
  if (chunk && !this.headersSent) this.setHeader("Cache-Control", "no-store");
  return origWrite.call(this, chunk, ...rest);
};
