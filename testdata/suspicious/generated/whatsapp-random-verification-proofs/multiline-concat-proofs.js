function generateVerificationMetadata() {
  const signatureMaterial = Buffer.from("NIXEL.MessageBuilderV4.7.0-VerificationSignature.Metadata");
  const certificateMaterial = Buffer.from("NIXEL.MessageBuilderV4.7.0-CertificateChain.Metadata");
  const signature = Buffer.concat([
    signatureMaterial,
    crypto.randomBytes(Math.max(0, 64 - signatureMaterial.length)),
  ]).toString("base64");
  const certificateChain = [
    Buffer.concat([
      certificateMaterial,
      crypto.randomBytes(Math.max(0, 684 - certificateMaterial.length)),
    ]).toString("base64"),
  ];
  return { proofs: [{ version: 1, signature, certificateChain }] };
}
