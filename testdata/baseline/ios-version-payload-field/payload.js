"use strict";
// API payload field, not an exploit version gate.
function friendAccept(appVersion, buildNumber) {
  return {
    during_signup: false,
    ios_version: `${appVersion}.${buildNumber}`
  };
}
module.exports = { friendAccept };
