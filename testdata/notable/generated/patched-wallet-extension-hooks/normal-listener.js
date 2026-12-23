"use strict";
function registerBackgroundHandler() {
  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
      if (msg && msg.type === "PING") sendResponse({ ok: true });
    });
  }
}
registerBackgroundHandler();
