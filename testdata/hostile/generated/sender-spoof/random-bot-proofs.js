import { getRandomValues } from 'crypto';
export const botMetadataSignature = () => {
  const signature = new Uint8Array(64);
  getRandomValues(signature);
  return signature;
};
export const wrap = () => ({
  verificationMetadata: {
    proofs: [{ signature: botMetadataSignature() }],
  },
});
