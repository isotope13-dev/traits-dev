// Control fixture: Node readable-stream wrap pattern checks typeof stream[i] === "function"
// and declares a helper function whose name ends in "Function". Must not match
// js-function-tagged-record-compile.
function wrapStream(target, stream) {
  for (var i in stream) {
    if (target[i] === void 0 && typeof stream[i] === "function") {
      target[i] = (function methodWrap(method) {
        return function methodWrapReturnFunction() {
          return stream[method].apply(stream, arguments);
        };
      })(i);
    }
  }
  return target;
}
module.exports = { wrapStream };
