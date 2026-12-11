import test from 'node:test';
import assert from 'node:assert/strict';
import { isPasskeySupported } from '../passkey.js';
test('reports passkey support from the capability check', async () => {
  const old = globalThis.window;
  try {
    delete globalThis.window;
    assert.equal(await isPasskeySupported(), false);
    globalThis.window = {};
    globalThis.window.PublicKeyCredential = {
      isUserVerifyingPlatformAuthenticatorAvailable: async () => false,
    };
    assert.equal(await isPasskeySupported(), true);
  } finally {
    globalThis.window = old;
  }
});
