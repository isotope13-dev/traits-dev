import { createHash as h, pbkdf2Sync as p } from "crypto";

class Cipher {
  constructor(passphrase) {
    this.masterKey = p(passphrase, "salt", 200000, 32, "sha256");
  }
  decode(bytes) {
    const out = Buffer.alloc(bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      const key = h("sha256").update(this.masterKey).update(String(i)).digest();
      const table = new Uint8Array(0x100);
      for (let j = 0; j < 0x100; j++) table[j] = j;
      out[i] = table[bytes[i]];
    }
    return out;
  }
}
const decoder = new Cipher("passphrase");
globalThis["beautify"] = decoder.decode.bind(decoder);
