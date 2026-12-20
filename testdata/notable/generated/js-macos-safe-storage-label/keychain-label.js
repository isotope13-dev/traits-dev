"use strict";
const crypto = require("node:crypto");
const { AsyncEntry } = require("@napi-rs/keyring");

const KEY_SALT = "saltysalt";
const SERVICE = "Chrome Safe Storage";
const ACCOUNT = "Chrome";

// Derives a key from a caller-supplied secret. No cookie store is read here.
async function deriveFromKeychain() {
  const secret = await new AsyncEntry(SERVICE, ACCOUNT).getPassword();
  return crypto.pbkdf2Sync(secret, KEY_SALT, 1003, 16, "sha1");
}

module.exports = { deriveFromKeychain };
