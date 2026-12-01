function label() {
  const signature = "signed-by-issuer";
  const certificateChain = ["issuer", "root"];
  return { signature, certificateChain };
}
