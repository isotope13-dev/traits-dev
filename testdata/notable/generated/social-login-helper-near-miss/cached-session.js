"use strict";
const cache = require("./token-cache");

// Read a session saved by an earlier login, without contacting any server.
function readCachedSession(path) {
  return cache.readTokens(path) || null;
}

module.exports = { readCachedSession };
