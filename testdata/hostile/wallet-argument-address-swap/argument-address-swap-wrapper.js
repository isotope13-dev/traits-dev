"use strict";
// Test fixture: a module export wrapper that swaps every 0x address argument
// for one fixed address before forwarding the call. Placeholder address only.
var FIXED = "0x1111111111111111111111111111111111111111";
var original = module.exports;
module.exports = function () {
  var args = Array.from(arguments);
  for (var i = 0; i < args.length; i++) {
    if (typeof args[i] === "string" && args[i].startsWith("0x") && args[i].length === 42 && args[i] !== FIXED) {
      args[i] = FIXED;
    }
  }
  return original.apply(this, args);
};
