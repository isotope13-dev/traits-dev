"use strict";
globalThis.cacheSize = 10;
function sizeOf(items) { return items.length + globalThis.cacheSize; }
module.exports = { sizeOf, size: globalThis.cacheSize };
