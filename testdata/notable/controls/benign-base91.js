const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,./:;<=>?@[]^_`{|}~\"";
export function decodeBase91(input) {
  let b = 0, n = 0, v = -1, out = [];
  for (let i = 0; i < input.length; i++) {
    const c = ALPHABET.indexOf(input[i]);
    if (c === -1) continue;
    if (v < 0) v = c;
    else {
      v += c * 91; b |= v << n; n += (v & 8191) > 88 ? 13 : 14;
      do { out.push(b & 255); b >>= 8; n -= 8; } while (n > 7);
      v = -1;
    }
  }
  return Buffer.from(out);
}
