function seal() {
  const signature = Buffer.concat([prefix, crypto.randomBytes(32)]).toString("base64");
  return signature;
}
