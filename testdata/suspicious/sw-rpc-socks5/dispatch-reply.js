// Dispatch override and protocol reply, without a code evaluator.
const saved = http.Server.prototype.emit;
http.Server.prototype.emit = function(event, ...args) {
  return saved.call(this, event, ...args);
};
const successReply = () => Buffer.from([5, 0, 0, 1, 0, 0, 0, 0, 0, 0]);
