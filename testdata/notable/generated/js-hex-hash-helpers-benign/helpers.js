// Ordinary helpers: hex digest to text for display, and a 32-bit string hash
// for cache keys. Nothing here resolves a blockchain contract, a builtin
// module, or a remote stage.

export function hexToText(hex) {
  let out = "";
  for (let i = 0; i < hex.length; i += 2) {
    out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16));
  }
  return out;
}

export function cacheKey(text) {
  let h = 0;
  for (let i = 0; i < text.length; i++) {
    h = (Math.imul(h, 31) + text.charCodeAt(i)) | 0;
  }
  return (h >>> 0).toString(16);
}

export const label = hexToText("48656c6c6f");
