function generateVerificationMetadata() {
  const signature = Buffer.concat([
    Buffer.from("prefix"),
    crypto.randomBytes(32),
  ]).toString("base64");
  const certificateChain = ["issuer", "root"];
  return { proofs: [{ version: 1, signature, certificateChain }] };
}
