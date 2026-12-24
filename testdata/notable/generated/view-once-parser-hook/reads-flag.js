(() => {
  const parser = window.require("WAWebE2EProtoParser");
  const original = parser.parseMsgProto;
  parser.parseMsgProto = function (message) {
    if (message.imageMessage && message.imageMessage.viewOnce) {
      console.debug("view-once image received");
    }
    return original.call(this, message);
  };
})();
