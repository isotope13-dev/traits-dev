function decodeApiResponse(ciphertextHex, keyHex, ivHex) {
  const b64 = "U2FsdGVkX19BQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFB";
  const key = CryptoJS.enc.Hex.parse(keyHex);
  const iv = CryptoJS.enc.Hex.parse(ivHex);
  const plain = CryptoJS.AES.decrypt(b64, key, { iv: iv, mode: CryptoJS.mode.CBC }).toString(CryptoJS.enc.Utf8);
  return JSON.parse(plain);
}
