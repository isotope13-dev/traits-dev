function generateVerificationMetadata() {
  const prefix = Buffer.from("marker");
  const signature = Buffer.concat([prefix, crypto.randomBytes(32)]).toString("base64");
  const certificateChain = [
    Buffer.concat([prefix, crypto.randomBytes(128)]).toString("base64"),
  ];
  return { proofs: [{ version: 1, signature, certificateChain }] };
}
