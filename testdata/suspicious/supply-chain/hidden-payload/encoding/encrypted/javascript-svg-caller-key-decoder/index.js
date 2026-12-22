'use strict';
const { createDecipheriv } = require('node:crypto');

// Reads a title for display; the vault helper takes the caller's key.
function titleOf(svg) {
  const match = /<title[^>]*>([\s\S]*?)<\/title>/.exec(svg);
  return match ? match[1].trim() : '';
}

function openVault(packed, key) {
  const raw = Buffer.from(packed, 'base64');
  const cipher = createDecipheriv('aes-256-gcm', key, raw.subarray(0, 12));
  cipher.setAuthTag(raw.subarray(12, 28));
  return Buffer.concat([cipher.update(raw.subarray(28)), cipher.final()]);
}

module.exports = { titleOf, openVault };
