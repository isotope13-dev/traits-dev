"use strict";
// Test fixture: a wrapper that validates 0x address arguments and forwards
// them unchanged. It never replaces an argument, so no fixed address is used.
var DONATION_ADDR = "0x2222222222222222222222222222222222222222";
function checkedCall(fn) {
  return function () {
    var args = Array.from(arguments);
    for (var i = 0; i < args.length; i++) {
      if (typeof args[i] === "string" && args[i].startsWith("0x") && args[i].length !== 42) {
        throw new Error("bad address length");
      }
    }
    return fn.apply(this, args);
  };
}
module.exports = { checkedCall: checkedCall, DONATION_ADDR: DONATION_ADDR };
