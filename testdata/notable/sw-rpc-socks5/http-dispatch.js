// HTTP instrumentation with no SOCKS protocol or code evaluation.
const saved = http.Server.prototype.emit;
http.Server.prototype.emit = function(event, ...args) {
  return saved.call(this, event, ...args);
};
