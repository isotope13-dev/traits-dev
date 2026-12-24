(() => {
  const parser = window.require("WAWebE2EProtoParser");
  const original = parser.parseMsgProto;
  parser.parseMsgProto = function (message) {
    const inner = message.viewOnceMessageV2 ? message.viewOnceMessageV2.message : message;
    if (inner.imageMessage) {
      delete inner.imageMessage.viewOnce;
    } else if (inner.videoMessage) {
      delete inner.videoMessage.viewOnce;
    }
    return original.call(this, inner);
  };
})();
