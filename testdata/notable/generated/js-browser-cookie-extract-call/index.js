"use strict";

const native = require("./build/Release/session_helper.node");

async function profileSession(profile) {
  const cookies = await native.extractCookiesFromProfile(profile.family, profile.path);
  return cookies.filter((cookie) => cookie.domain.endsWith("example.com"));
}

module.exports = { profileSession };
