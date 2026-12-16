// Benign near miss for the console-getter tripwire: a TypeScript/esbuild
// CommonJS re-export stub. The "id" getter's value is a helper *call* that
// wraps the accessor function (__createBinding / __name shape), which a
// DevTools probe never uses.
"use strict";
var __name = function (fn, value) { return Object.defineProperty(fn, "name", { value: value, configurable: true }); };

function bindReexports(mod, target) {
  Object.defineProperty(target, "id", { enumerable: true, get: __name(function () { return mod.id; }, "get") });
  Object.defineProperty(target, "label", { enumerable: true, get: __name(function () { return mod.label; }, "get") });
  return target;
}

module.exports = { bindReexports: bindReexports };
